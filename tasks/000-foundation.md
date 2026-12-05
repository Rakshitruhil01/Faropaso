# 000 Foundation: theme, scaffold, task board

- **Title:** Foundation: theme, scaffold, task board
- **Status:** done
- **Owner agent:** foundation-agent
- **Files it may touch:**
  - `package.json`
  - `tsconfig.json`
  - `next.config.ts`
  - `eslint.config.mjs`
  - `.gitignore`
  - `.env.example`
  - `src/styles/**`
  - `src/app/layout.tsx`
  - `src/app/page.tsx (shell only)`
  - `src/app/page.module.css (shell only)`
  - `src/components/Header*`
  - `src/components/Footer*`
  - `src/components/ScreenFrame*`
  - `src/content/**`
  - `docs/THEME.md`
  - `README.md`
  - `tasks/**`
- **Depends on:** none

## Description
Choose theme, scaffold Next.js (App Router, TS), typed content modules, base layout/header/footer, themed minimal shell, README, task board.

## Acceptance criteria
- [x] docs/THEME.md records fonts, scale, palette and WCAG ratios
- [x] npm run lint, npx tsc --noEmit and npm run build pass
- [x] Content modules exist with approval flags and labeled placeholders
- [x] tasks/README.md, BOARD.md and Phase 2 task files exist

## Log of what was done
- Theme decided: Fraunces + Instrument Sans, cream/ink/beacon-red #A8350F, CSS variables + CSS Modules.
- Scaffolded app, content modules, shell page.
- lint, tsc, build all pass.
- Created tasks 001-011.

## Handoff notes
Tokens are the single source of truth: add tokens, never hardcode. /#work, /#services and /#brief anchors do not exist yet; tasks 001, 002, 003 and 005 add them. Header and Footer are owned here; ask via Handoff notes before editing, or see task 010 for the a11y pass which may touch them.
