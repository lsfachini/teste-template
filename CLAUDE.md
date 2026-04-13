# CLAUDE.md

This file provides context for Claude Code when working on this repository.

## Project overview

React 19 + TypeScript 5.9 web application template using Vite 7, Tailwind CSS 4, Apollo Client 3 (GraphQL), and Biome 2.x for linting/formatting.

## Key references

- **[agents.md](./agents.md)** — Full architecture, conventions, file naming, and coding standards
- **[docs/SOLID_HOOKS_GUIDE.md](./docs/SOLID_HOOKS_GUIDE.md)** — SOLID refactoring guide for hooks and components

## Quick rules

- Use path aliases: `@app`, `@atomic`, `@assets`, `@utils`, `@atomic-samples`
- Biome is the only linter/formatter — no ESLint/Prettier
- Atomic Design: `atm.*`, `mol.*`, `obj.*`, `org.*` prefixes
- No business logic in `atomic/` — it must not depend on `@app`
- Hooks with many responsibilities should be split into: pure mutation, domain service, composition hook
- Run `bun run lint` and `bun run type-check` before finalizing changes
