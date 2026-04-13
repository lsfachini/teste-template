---
name: create-list
description: Creates a listing page following the module pattern
argument-hint: "[module/entity]"
---

# Skill: Create Listing Page

Creates a listing page following the module pattern in `src/app/modules/`.

## Usage

```
/create-list <module-name>/<entity-name>
```

Example: `/create-list product/product`, `/create-list product/orders`, `/create-list account/users`

## Instructions

When receiving the command, execute the following steps:

### 1. Create the page file

Create at `src/app/modules/<module-name>/<entity-name>-listing.page.tsx`

**IMPORTANT:** The component must have `export default` to work with lazy loading.

### 2. Update the module routes file

In `src/app/modules/<module-name>/<module-name>.routes.ts`, add the new route:

```ts
export const <Module>Routes = {
  Base: '/<module>',
  // ... existing routes
  <Entity>Listing: '/<module>/<entity>-listing',
};
```

### 3. Update the module index

In `src/app/modules/<module-name>/index.ts`, add the lazy export:

```ts
export const Lazy<Entity>ListingPage = lazy(() => import(/* webpackPrefetch: true */ './<entity>-listing.page'));
```

### 4. Update root.router.tsx

In `src/root.router.tsx`:

1. Add the lazy component import (if it doesn't exist):
```ts
import { Lazy<Entity>ListingPage } from '@app/modules/<module>';
```

2. Add the routes import (if it doesn't exist):
```ts
import { <Module>Routes } from '@app/modules/<module>/<module>.routes';
```

3. Add the route inside the Layout:
```tsx
<Route path={<Module>Routes.<Entity>Listing} element={<Lazy<Entity>ListingPage />} />
```

4. Add an item to the sidebar menu in the `links` array:
```ts
export const links: MenuLink[] = [
  // ... existing links
  { to: <Module>Routes.<Entity>Listing, content: '<Entities>', icon: <FaIcon.List /> },
];
```

**IMPORTANT:** The `links` array is passed to the `<Layout>` component and renders the sidebar menu. Always add the new page to the menu so the user can navigate to it.

### 5. Verify

Run `npx tsc --noEmit` to ensure there are no type errors.

## Available components

| Component | Import | Usage |
|-----------|--------|-------|
| `Grid`, `Row`, `Col` | `@atomic/obj.grid` | Responsive layout |
| `Card`, `Card.Item` | `@atomic/atm.card` | Container |
| `H1`, `H2`, `Body`, `BodySecondary` | `@atomic/atm.typography` | Text |
| `Table`, `THead`, `TBody`, `TR`, `TH`, `TD` | `@atomic/mol.table` | Table |
| `Badge` | `@atomic/atm.badge` | Status (colors: primary, secondary, success, danger, neutral) |
| `Button` | `@atomic/atm.button` | Actions (variants: primary, secondary, cta, danger, neutral; props: link, outlined) |
| `Pagination` | `@atomic/atm.pagination` | Pagination |
| `OrderBy` | `@atomic/mol.order-by` | Column sorting |
| `Divider` | `@atomic/atm.divider` | Separator |

## Reference

- Page example: `src/atomic-samples/example-pages/create-list-example.page.tsx`
- Routes pattern: `src/atomic-samples/example-pages/example-pages.routes.ts`
- Index pattern: `src/atomic-samples/example-pages/index.ts`
- Main router: `src/root.router.tsx`
