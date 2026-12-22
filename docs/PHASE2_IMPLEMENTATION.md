# Phase 2 foundation overlay
This ZIP is a **non-destructive overlay**, not a replacement for the existing working project.

## Apply on a feature branch
1. `git switch develop` (or `main` if `develop` does not exist).
2. `git switch -c feature/phase2-design-foundation`
3. Copy `src/i18n/config.ts`, `src/components/layout/site-header.tsx`, `src/app/[locale]/layout.tsx` into the project.
4. Append `src/app/globals.macord.css` contents to your existing `src/app/globals.css`. Do not replace Tailwind imports.
5. Inspect existing `src/app/[locale]/page.tsx` and `src/app/layout.tsx` before merging. Root `<html lang="en">` remains a locale correctness issue; do not add a nested `<html>` in locale layout. Address via a routing/layout refactor in the next iteration.
6. Run `npm run lint`, `npm run typecheck`, `npm run build`; resolve conflicts with the existing starter.
7. Commit only after passing checks.

## shadcn/ui integration, next task
Run `npx shadcn@latest init` in the project root, review changes to globals.css and components.json, then `npx shadcn@latest add navigation-menu sheet accordion button input select textarea checkbox radio-group progress dialog alert table card` selectively. Confirm CLI output and version compatibility before committing. The current header is a dependency-free functional baseline, **not yet a shadcn NavigationMenu/Sheet implementation**.

## Known limitations
- Proposed Next.js child routes are not implemented yet and will 404 until added.
- Desktop dropdown uses native `<details>`; replace with shadcn NavigationMenu after setup.
- Mobile menu uses a native toggle; replace with shadcn Sheet after setup.
- Language switch preserves path string but assumes every localized route exists.
- No real admissions data, payments, portals, or verified school claims.
