# SOLID Analyzer Memory

## Project Context
- React/TypeScript codebase with atomic design pattern
- Uses path aliases like @atomic/, @app/
- Module structure: src/app/modules/ (not src/modules/)
- Component showcase in /atomic-samples/
- Example pages for demonstrating patterns

## Common Patterns Observed
- React functional components with hooks
- Route configuration as JSX (React Router v6 style)
- Tailwind CSS with tailwind-variants for styling
- Atomic design: atoms (atm.*), molecules (mol.*), objects (obj.*)
- Modules use .page.tsx, .routes.ts, .strings.ts, index.ts pattern
- Lazy loading via React.lazy() for code splitting

## Analysis Findings

### Account Module Analysis (2026-02-07)

**Common Violations:**
1. DIP - Direct DOM manipulation in ThemeProvider (src/app/core/theme/theme.context.tsx)
   - Fix: Abstract DOM operations into injected service interface
2. SRP - Business logic TODOs in presentation components
   - Prevention: Establish custom hooks pattern early (use-* hooks)
3. SRP - Navigation styling duplication in NavLink components

**Good Patterns:**
- Proper string externalization in .strings.ts files
- Route constants centralized in .routes.ts files
- TypeScript interfaces for contracts (IThemeContext)

**Recommendations:**
- Create abstraction layers for side effects (localStorage, DOM, API)
- Use custom hooks for business logic (data fetching, state management)
- Extract repeated UI patterns to components
- Prepare for OCP with config-driven approaches
