# AGENTS.md – Instruções para Agentes de IA

Este documento descreve os padrões, convenções e arquitetura do projeto para que agentes de IA possam realizar alterações de forma consistente e alinhada ao código existente.

---

## 1. Stack e ferramentas

- **Runtime:** Bun >= 1.0.0
- **Frontend:** React 19, TypeScript 5.9, Vite 7
- **Estilo:** Tailwind CSS 4, `tailwind-variants` (tv)
- **Lint e formato:** Biome 2.x (único linter/formatter; não usar ESLint/Prettier)
- **Roteamento:** React Router 7
- **Dados:** Apollo Client 3, GraphQL com codegen (near-operation-file)
- **Formulários:** react-hook-form, validadores em `@atomic/obj.form/validators`
- **Documentação de componentes:** Storybook 9
- **E2E:** Cypress 15 (app em `http://localhost:4000`)
- **Git hooks:** Husky (pre-commit: lint-staged + type-check; pre-push: type-check)
- **Editor:** Formatação com Biome, format on save (ver `.vscode/settings.json`)

Sempre que alterar código: usar **path aliases** (`@app`, `@atomic`, etc.), manter **Biome** e **TypeScript** sem erros (incluindo após suas edições).

---

## 2. Path aliases (tsconfig)

Use sempre os aliases em vez de caminhos relativos longos:

| Alias | Caminho |
|-------|---------|
| `@app` / `@app/*` | `src/app/*` |
| `@assets` / `@assets/*` | `src/assets/*` |
| `@atomic` / `@atomic/*` | `src/atomic/*` |
| `@atomic-samples` / `@atomic-samples/*` | `src/atomic-samples/*` |
| `@utils` / `@utils/*` | `src/utils/*` |

Exemplo: `import { Button } from '@atomic/atm.button'`, `import { useLogin } from '@app/domain/login/login.use-case'`.

---

## 3. Estrutura de pastas

```
src/
├── app/                    # Aplicação (features, dados, domínio)
│   ├── core/               # Infraestrutura: route, storage, store, theme, browser
│   ├── data/               # Camada de dados: graphql, firebase, analytics
│   ├── domain/             # Use cases (login, logout, analytics)
│   ├── model/              # Interfaces e tipos de domínio (User, AppError, etc.)
│   ├── modules/            # Módulos por feature (auth, account, home, layout, example)
│   ├── route-guard/        # Guards de rota (ex.: useAuthGuard)
│   └── stores/             # Stores globais (user, theme)
├── atomic/                 # Design system (Atomic Design)
├── assets/                 # CSS, fonts, icons, imagens
├── utils/                  # Utilitários genéricos
├── root.router.tsx         # Roteamento raiz
└── ...
```

- **Não** colocar lógica de negócio dentro de `atomic/`. Componentes atômicos são reutilizáveis e sem dependência de `@app`.
- **Não** importar `@app` de dentro de `atomic/` (exceto se houver exceção documentada).

---

## 4. Atomic Design (`src/atomic/`)

O design system segue Atomic Design com prefixos por tipo:

| Prefixo | Significado | Exemplo |
|---------|-------------|---------|
| `atm.*` | Atoms (componentes básicos) | `atm.button`, `atm.text-input` |
| `mol.*` | Molecules (composição de atoms) | `mol.tab`, `mol.table`, `mol.loading` |
| `obj.*` | Objects/Organisms (form, grid, modal, etc.) | `obj.form`, `obj.flex`, `obj.modal` |
| `org.*` | Organisms (telas/placeholders) | `org.screen-placeholder` |

Cada pasta de componente segue o padrão:

- `index.ts` – re-exportações públicas do componente
- `*.component.tsx` – componente principal
- `*.component.style.tsx` – estilos com `tailwind-variants` (tv)
- `*.component.stories.tsx` – Storybook (quando aplicável)
- `*.strings.ts` – textos/i18n do componente (quando necessário)

Novos componentes atômicos devem ser exportados em `src/atomic/index.ts`.

---

## 5. Convenções de nomenclatura de arquivos

| Tipo | Padrão | Exemplo |
|------|--------|---------|
| Componente React | `*.component.tsx` | `button.component.tsx`, `form-field.component.tsx` |
| Estilos (tv) | `*.component.style.tsx` | `button.component.style.tsx` |
| Storybook | `*.component.stories.tsx` | `button.component.stories.tsx` |
| Página | `*.page.tsx` | `login.page.tsx`, `home.page.tsx` |
| Rotas (paths) | `*.routes.ts` | `auth.routes.ts`, `home.routes.ts` |
| Hook | `*.hook.ts` ou `*.hook.tsx` | `form-field-watch.hook.ts`, `useAuthGuard.hook.tsx` |
| Use case / domínio | `*.use-case.ts` | `login.use-case.ts`, `logout.use-case.ts` |
| Modelo / tipo | `*.model.ts` | `user.model.ts`, `form.model.ts` |
| Validator | `*.validator.ts` | `required.validator.ts`, `email.validator.ts` |
| Strings | `*.strings.ts` | `validators.strings.ts`, `layout.strings.ts` |
| GraphQL (definição) | `*.mutation.graphql`, `*.query.graphql`, `*.fragment.graphql` | em `app/data/graphql/` |
| GraphQL (gerado) | `*.mutation.ts`, `*.query.ts`, `*.fragment.ts` | em `app/data/graphql/generated/` |

Mantenha esse padrão em arquivos novos ou ao refatorar.

---

## 6. Convenções de código (Biome + TypeScript)

- **Componentes:** tipar com `React.FC` e interface `*Props` (ex.: `ButtonProps`).
- **Estilos:** usar `tailwind-variants` (`tv`). Exportar `style` e `type StyleVariants = VariantProps<typeof style>`. Props de estilo estendem `StyleVariants`.
- **Aspas:** aspas simples para JS/TS; aspas duplas para JSX (configurado no Biome).
- **Formatação:** 2 espaços, `lineWidth: 120`, vírgula final, ponto e vírgula sempre.
- **Imports:** deixar o Biome organizar (`organizeImports`). Agrupamentos típicos: React, aliases `@app`/`@atomic`, terceiros, relativos.
- **console:** evitar `console.log`; `console.warn` e `console.error` são permitidos (regra Biome).
- **Hooks:** hooks no topo do componente; não dentro de condicionais/loops (regra `useHookAtTopLevel`).

Antes de finalizar alterações, rodar `bun run lint` e `bun run type-check` (ou equivalente no ambiente).

---

## 7. Camada de aplicação (`src/app/`)

### 7.1 Módulos (`app/modules/`)

Cada feature (auth, account, home, layout, example) costuma ter:

- `*.page.tsx` – páginas (ex.: `login.page.tsx`)
- `*.routes.ts` – objeto com paths (ex.: `AuthRoutes.Login`, `AuthRoutes.ForgotPassword`)
- `index.ts` – exporta lazy das páginas (ex.: `LazyLoginPage`, `LazyRegistrationPage`)

Rotas são usadas em `root.router.tsx`. Novas rotas devem ser registradas lá e, se for menu, em `links` / `sampleMenuLinks` conforme o caso.

### 7.2 Domain (`app/domain/`)

Use cases por domínio (login, logout, analytics). Preferir:

- Hooks que apenas orquestram (ex.: `useLogin`).
- Lógica de negócio e efeitos (analytics, store) em **services** ou funções puras, quando isso reduzir acoplamento e facilitar testes.

O projeto tem documentos `.agents/skills/solid/SKILL.md`. Ao tocar em hooks ou componentes com muitas responsabilidades, considere separar: mutation pura, serviço de domínio, hook de composição.

### 7.3 Data (`app/data/`)

- **GraphQL:** operações em `app/data/graphql/` (mutation, query, fragment). Código gerado em `app/data/graphql/generated/`. Schema em `app/data/graphql/schema.json`. Codegen configurado em `codegen.yml` (preset near-operation-file). Após alterar `.graphql`, rodar `bun run schema`.
- **Firebase/Analytics:** clients e mappers em `data/firebase/`, `data/analytics/`.

### 7.4 Model (`app/model/`)

Interfaces e tipos compartilhados (ex.: `User`, `AppError`). Exportações centralizadas em `app/model/index.ts` quando fizer sentido.

### 7.5 Core (`app/core/`)

- **route:** `GuardElement`, hooks de navegação e guard.
- **store:** base stores, `LocalStore`, criação de store.
- **storage:** abstração de persistência (localStorage, etc.).
- **theme:** contexto e interface de tema.

Não duplicar lógica que já existe em `core/`; reutilizar e estender quando necessário.

---

## 8. Formulários

- Usar `Form` e `FormField` de `@atomic/obj.form`.
- Validadores em `@atomic/obj.form/validators` (ex.: `Validators.RequiredValidator()`, `Validators.EmailValidator()`). Novos validadores: criar `*.validator.ts` e exportar no `index` dos validators.
- Valores padrão por tipo de input: o objeto `DefaultValues` em `form-field.component.tsx` mapeia `displayName` do input para valor padrão. Ao adicionar novo tipo de input ao formulário, atualizar esse objeto se precisar de default específico (conforme README).

---

## 9. GraphQL

- Colocar operações em `src/app/data/graphql/` (subpastas mutation, query, fragment conforme organização atual).
- Gerar tipos/hooks com o codegen (config em `codegen.yml`). Rodar `bun run schema` após alterar arquivos `.graphql`.
- Importar tipos e documentos dos arquivos gerados em `app/data/graphql/generated/*`.

---

## 10. Storybook

- Stories em: `src/atomic/**/*.stories.@(ts|tsx)` e `src/app/components/**/*.stories.@(ts|tsx)`.
- Ao criar componente em `atomic/`, adicionar `*.component.stories.tsx` no mesmo diretório para documentar variantes e estados.

---

## 11. Testes E2E (Cypress)

- Specs em `cypress/e2e/` (ex.: `home/home.cy.ts`).
- App deve estar rodando na porta 4000 para `bun run test:e2e`. Usar `bun run cypress:open` para modo interativo.

---

## 12. Checklist rápido para o agente

Ao implementar ou refatorar:

1. **Paths:** Usar apenas aliases `@app`, `@atomic`, `@assets`, `@utils`, `@atomic-samples`.
2. **Nomes de arquivos:** Seguir `*.component.tsx`, `*.page.tsx`, `*.routes.ts`, `*.hook.ts`, `*.use-case.ts`, `*.model.ts`, `*.validator.ts`, `*.strings.ts`.
3. **Atomic:** Novos componentes em `atm.*` / `mol.*` / `obj.*` / `org.*` com `index.ts` + `.component.tsx` + `.component.style.tsx` (tv) e export em `atomic/index.ts`.
4. **Estilos:** Apenas Tailwind + `tailwind-variants`; sem CSS-in-JS ad hoc.
5. **Lint/format:** Biome; não introduzir ESLint/Prettier. Rodar `bun run lint` e `bun run type-check`.
6. **Formulários:** `Form` + `FormField` + validators de `@atomic/obj.form/validators`.
7. **Rotas:** Definir em `*.routes.ts` do módulo e registrar em `root.router.tsx`; lazy no `index.ts` do módulo.
8. **SOLID:** Ao tocar em hooks ou componentes grandes, considerar separação em mutation pura, service e hook de composição (ver SOLID_REFACTORING_SUGGESTION.md).
9. **GraphQL:** Alterar `.graphql` em `app/data/graphql/`, rodar `bun run schema` e usar apenas tipos/hooks gerados.
10. **Documentação:** Novos componentes atômicos com story em `*.component.stories.tsx`.

---

## 13. Comandos úteis

| Comando | Uso |
|---------|-----|
| `bun install` | Instalar dependências |
| `bun run start` | Desenvolvimento (lint:fix + type-check + vite na porta 4000) |
| `bun run dev` | Idem, com host exposto |
| `bun run build` | Build de produção (tsc + vite build) |
| `bun run lint` | Biome check + type-check |
| `bun run lint:fix` | Biome check --write |
| `bun run type-check` | `tsc -b` |
| `bun run storybook` | Storybook em http://localhost:6006 |
| `bun run test:e2e` | Cypress (app em 4000) |
| `bun run cypress:open` | Cypress UI |
| `bun run schema` | Gerar tipos GraphQL |

---

Este arquivo deve ser usado como referência principal para manter consistência ao sugerir ou aplicar mudanças no repositório.
