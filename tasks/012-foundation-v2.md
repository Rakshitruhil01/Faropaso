# 012 Foundation v2: tokens, brand mark, header, footer, primitives

- **Title:** Foundation v2
- **Status:** done
- **Owner agent:** foundation-v2-agent
- **Files it may touch:**
  - `src/styles/tokens.css`
  - `src/styles/globals.css` (scroll-padding block and `.js`-free reveal rules only; preserve QA a11y fixes)
  - `src/app/layout.tsx` (theme no-flash script, `suppressHydrationWarning`, `id="top"`, themeColor)
  - `src/components/Header*`, `src/components/Footer*`, `src/components/ThemeToggle*`
  - `src/components/brand/**`
  - `src/components/ui/**`
  - `src/content/nav.ts` (new), `src/content/index.ts` (one export line)
  - `docs/THEME.md`
  - Not allowed: `docs/QA.md`, `docs/PERFORMANCE.md`, `src/app/page.tsx`
- **Depends on:** 000, 010/011 (a11y fixes preserved, not blocking)

## Description
Plan item "foundation-v2". Adds raised surface, deep ink feature band, accent band, beam gradient, shadows and a dark theme (`data-theme="dark"` plus `prefers-color-scheme` default). Adds an original lighthouse-and-steps SVG mark (proposed, text wordmark kept). Sticky header with scroll shrink, active-section highlight, mobile menu (focus trap, Escape, `aria-expanded`) and a persisted no-flash theme toggle. Full footer driven by `src/content/nav.ts` (`enabled` flag per route) with legal links and back-to-top. Shared primitives in `src/components/ui/`: Reveal, Section, Eyebrow, Button.

## Acceptance criteria
- [x] Tokens: raised, band, accent band, beam, shadows, dark theme; AA contrast recorded in docs/THEME.md
- [x] Brand mark component, labeled as proposed in docs/THEME.md, text wordmark retained
- [x] Header: sticky, shrinks on scroll, active section, mobile menu (trap, Escape, aria-expanded), theme toggle without flash and persisted
- [x] Footer: sitemap from nav config (only enabled routes), legal links, back-to-top
- [x] Primitives Reveal, Section, Eyebrow, Button; content visible without JS and with reduced motion
- [x] Tasks 013-018 filed and on BOARD.md
- [x] `npm run lint`, `npx tsc --noEmit`, `npm run build` pass

## Log of what was done
- 2026-12-02 tokens.css: added raised, band, accent band, beam, shadows, `--duration-slow`, `--header-height-compact`, dark theme (data-theme and prefers-color-scheme). Contrast in docs/THEME.md.
- Added `src/components/brand/BrandMark` (proposed mark), `src/components/ui/{Reveal,Section,Eyebrow,Button}`, `src/content/nav.ts` (+ export lines in `src/content/index.ts`).
- Header: `Header.tsx` is now a server wrapper, new `HeaderClient.tsx` (sticky, shrink, active section via scroll, mobile menu with focus trap, Escape, `aria-expanded`), `ThemeToggle.tsx`, rewritten `Header.module.css`.
- Footer rewritten (sitemap from nav config, legal nav, back-to-top via `#top`).
- `layout.tsx`: inline theme script in `<head>`, `suppressHydrationWarning`, `id="top"` on body, themeColor light/dark.
- `globals.css` lines changed: the `@media (max-width: 40rem)` scroll-padding block now `@media (max-height: 30rem)`. QA's earlier "header static below 40rem" fix is replaced because the header is now a single row; it still scrolls away on viewports under 30rem tall. All other QA fixes (focus ring, skip link, reduced motion, 44px `.btn`) kept.
- Checks: `npm run lint` and `npx tsc --noEmit` pass. `npm run build` fails in the repo with "no direct app page entry found for /_not-found" because a `next dev -p 3003` process shares `.next`; it passes (6 pages) in a clean copy of the project.
- Tasks 013-018 created, BOARD.md updated.

## Handoff notes
- Header and footer links come from `src/content/nav.ts`; tasks that create a route flip its `enabled` flag (017 for service pages, process, about, faq, engagement, privacy, terms). Legal group and extra groups stay hidden until then.
- Brand mark is a proposal for owner approval. Text wordmark kept.
- Not yet used anywhere on the page: `Section`, `Reveal`, `Eyebrow`, `Button` (for 013 to 017).
- Mobile nav is a JS menu; without JS on narrow screens the footer sitemap and the hero CTA remain.
- QA (010): please re-test header at 360px, 200% zoom, keyboard (Tab trap, Escape), and dark theme contrast; `docs/QA.md` untouched by this task.
