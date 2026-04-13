# SOLID Guide for React Hooks and Components

This guide describes how to apply SOLID principles when refactoring hooks and components with too many responsibilities in this project. The goal is to separate **pure mutation**, **domain service**, and **composition hook**.

---

## Separation overview

When you find a hook or component that does too many things (fetches data, updates state, fires analytics, validates, etc.), consider splitting it into three layers:

```
┌─────────────────────────────────────────────┐
│  Composition Hook (useLogin)                │  ← Orchestrates, connects the pieces
│  Just glue: calls mutation + service        │
├─────────────────────────────────────────────┤
│  Domain Service (LoginService)              │  ← Pure business logic
│  Pure functions or objects without React     │
├─────────────────────────────────────────────┤
│  Pure Mutation / Query (useLoginMutation)   │  ← API communication only
│  GraphQL only, no business side-effects     │
└─────────────────────────────────────────────┘
```

### Principles applied

| Principle | Application |
|-----------|-------------|
| **S** – Single Responsibility | Each layer has a single reason to change |
| **O** – Open/Closed | Services can be extended (new side-effects) without modifying the mutation |
| **L** – Liskov Substitution | Consistent return interfaces allow swapping implementations |
| **I** – Interface Segregation | Hooks expose only what the consumer needs |
| **D** – Dependency Inversion | Composition hook depends on abstractions (service), not concrete implementations |

---

## Practical example: `useLogin`

### Before (mixed responsibilities)

The `useLogin` hook in `src/app/domain/login/login.use-case.ts` currently:

1. Calls the GraphQL mutation (`useMutation`)
2. Updates user state (`setUser`)
3. Fires analytics (`AnalyticsServices.login`, `sendAnalyticsEvent`)
4. Manages callbacks (`onCompleted`, `onError`)

```typescript
// ❌ Before: hook with too many responsibilities
export function useLogin(params?: LoginUseCaseParams) {
  const [, setUser] = useUserStore();
  const [login, { data, error, loading }] = useMutation(LoginDocument, {
    onCompleted: loginResult => {
      AnalyticsServices.login(loginResult.login.user.id, { ... });
      sendAnalyticsEvent(AnalyticsEvent.Login);
      setUser({ ...loginResult.login.user, token: loginResult.login.token });
      params?.onCompleted?.();
    },
    onError: params?.onError,
  });
  return { login, data, error, loading };
}
```

### After (separated into 3 layers)

#### 1. Pure mutation (`login.mutation.hook.ts`)

Responsibility: only execute the GraphQL call and return the result.

```typescript
// src/app/domain/login/login.mutation.hook.ts
import { useMutation } from '@app/data/graphql';
import { LoginDocument, type LoginMutation, type LoginMutationVariables } from '@app/data/graphql/generated/login.mutation';
import type { AppError } from '@app/model';
import type { FetchResult, MutationOptions } from '@apollo/client';

type LoginMutationOptions = Pick<
  MutationOptions<LoginMutation, LoginMutationVariables>,
  'onCompleted' | 'onError'
>;

export function useLoginMutation(options?: LoginMutationOptions) {
  const [login, { data, error, loading }] = useMutation<LoginMutation, LoginMutationVariables>(
    LoginDocument,
    options,
  );

  return {
    login,
    data,
    error: error as AppError | undefined,
    loading,
  };
}
```

#### 2. Domain service (`login.service.ts`)

Responsibility: pure business logic — transform data, fire domain side-effects. No React hooks, fully testable.

```typescript
// src/app/domain/login/login.service.ts
import type { LoginMutation } from '@app/data/graphql/generated/login.mutation';
import type { User } from '@app/model';
import { AnalyticsEvent } from '@app/model';
import { AnalyticsServices, sendAnalyticsEvent } from '../analytics';

export const LoginService = {
  /**
   * Extracts the user from the mutation result, including the token.
   */
  mapLoginResultToUser(loginResult: LoginMutation): User {
    return {
      ...loginResult.login.user,
      token: loginResult.login.token,
    };
  },

  /**
   * Fires all analytics events related to login.
   */
  trackLogin(userId: string, userProperties: Record<string, unknown>): void {
    AnalyticsServices.login(userId, userProperties);
    sendAnalyticsEvent(AnalyticsEvent.Login);
  },
};
```

#### 3. Composition hook (`login.use-case.ts`)

Responsibility: orchestrate mutation + service + state. Minimal "glue" code.

```typescript
// src/app/domain/login/login.use-case.ts
import { useUserStore } from '@app/stores';
import { useLoginMutation } from './login.mutation.hook';
import { LoginService } from './login.service';

interface LoginUseCaseParams {
  onCompleted?: () => void;
  onError?: () => void;
}

export function useLogin(params?: LoginUseCaseParams) {
  const [, setUser] = useUserStore();

  const { login, data, error, loading } = useLoginMutation({
    onCompleted: loginResult => {
      const user = LoginService.mapLoginResultToUser(loginResult);
      LoginService.trackLogin(loginResult.login.user.id, {
        sampleProperty: 'sampleValue',
        sampleNullableProperty: null,
        sampleBooleanProperty: true,
      });
      setUser(user);
      params?.onCompleted?.();
    },
    onError: params?.onError,
  });

  return { login, data, error, loading };
}
```

---

## Practical example: `useAuthGuard`

### Before (mixed responsibilities)

The `useAuthorized` hook in `src/app/route-guard/useAuthGuard.hook.tsx` currently:

1. Reads user state (`useUserStore`)
2. Validates token (`isTokenExpired`)
3. Syncs tabs (`useSyncTabLocalStorage`)
4. Determines if authenticated

```typescript
// ❌ Before
export const useAuthorized = () => {
  const [user] = useUserStore();
  const isAuthenticated = !isTokenExpired(user?.token);
  useSyncTabLocalStorage({
    storageKey: localStorage.User,
    onChange: () => userStoreInstance.refreshState(),
  });
  return isAuthenticated && !!user?.email;
};
```

### After (separated responsibilities)

#### 1. Auth service (`auth.service.ts`)

```typescript
// src/app/domain/auth/auth.service.ts
import type { User } from '@app/model';
import { isTokenExpired } from '@utils/token.utils';

export const AuthService = {
  isUserAuthenticated(user: User | null | undefined): boolean {
    if (!user?.email || !user?.token) return false;
    return !isTokenExpired(user.token);
  },
};
```

#### 2. Composition hook (simplified)

```typescript
// src/app/route-guard/useAuthGuard.hook.tsx
import { useSyncTabLocalStorage } from '@app/core/storage';
import { AuthService } from '@app/domain/auth/auth.service';
import { userStoreInstance, useUserStore } from '@app/stores';

export const useAuthorized = () => {
  const [user] = useUserStore();

  useSyncTabLocalStorage({
    storageKey: localStorage.User,
    onChange: () => userStoreInstance.refreshState(),
  });

  return AuthService.isUserAuthenticated(user);
};
```

---

## When to apply this separation

**Apply when:**
- The hook has more than ~30 lines of logic
- The hook mixes API calls + business logic + side-effects
- You need to test business logic in isolation
- Multiple hooks duplicate the same transformation/validation logic
- The `onCompleted`/`onError` of a mutation has complex logic

**Do not apply when:**
- The hook is simple (just wraps a `useQuery` or `useMutation` without side-effects)
- The logic is trivial (1-2 lines of transformation)
- There is no business logic, just data binding for UI
- Creating a service would be over-engineering for the case

---

## Naming conventions

| Layer | Suffix | Example |
|-------|--------|---------|
| Pure Mutation/Query | `*.mutation.hook.ts` / `*.query.hook.ts` | `login.mutation.hook.ts` |
| Domain Service | `*.service.ts` | `login.service.ts`, `auth.service.ts` |
| Composition Hook | `*.use-case.ts` | `login.use-case.ts` |

---

## Benefits

1. **Testability:** Services are pure functions — testable without React/Apollo mocks
2. **Reusability:** The same service can be used by multiple hooks
3. **Maintainability:** Analytics changes don't affect the mutation; API changes don't affect business logic
4. **Readability:** Each file has a clear responsibility and is small
5. **Debugging:** Errors are isolated to the correct layer

---

## Refactoring checklist

When refactoring a hook with too many responsibilities:

- [ ] Identify the distinct responsibilities in the hook
- [ ] Extract GraphQL calls into a `*.mutation.hook.ts` or `*.query.hook.ts`
- [ ] Extract business logic (transformations, validations, domain side-effects) into a `*.service.ts`
- [ ] Keep the original hook as an orchestrator, calling mutation + service
- [ ] Ensure the service does not use React hooks (pure functions or simple objects)
- [ ] Verify the hook's public interface hasn't changed (backward-compatible)
- [ ] Run `bun run lint` and `bun run type-check`
