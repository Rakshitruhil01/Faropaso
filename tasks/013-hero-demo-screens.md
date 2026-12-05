# 013 Hero upgrade and sample-data demo screens

- **Title:** Hero v2 and original demo screens
- **Status:** in-progress
- **Owner agent:** hero-demo-agent
- **Files it may touch:**
  - `src/components/hero/**`
  - `src/components/demo/**` (new)
  - `src/content/hero.ts`, `src/content/demo.ts` (new)
  - `src/content/media.ts` (swap-in entries for demo screens only)
  - `src/app/page.tsx` (composition lines for Hero only)
- **Depends on:** 012

## Description
Upgrade the hero with the large headline, beam motif (`--gradient-beam`), and an audience switcher as two prominent cards ("Have a Figma file?" / "Planning a launch?") that deep-link to `/#brief`. Build original demo screens in code (a SaaS landing page and a product-site mock) in browser and phone frames, with fully invented sample data and a visible label "Sample data, self-initiated demo". Optional play/pause walkthrough, static by default. Use `Section`, `Reveal`, `Eyebrow`, `Button` from `src/components/ui` and `BrandMark` from `src/components/brand`. Copy lives in `src/content`.

## Acceptance criteria
- [ ] Hero legible at 360px and 200% zoom, primary CTA before the screen on mobile
- [ ] Demo screens marked as sample data, no real client names, logos, metrics or prices
- [ ] Walkthrough off by default, user-controlled, honours reduced motion; content readable without it
- [ ] Real screenshots can replace demo screens through `src/content/media.ts`
- [ ] Works in light and dark themes (tokens only)
- [ ] lint, tsc, build pass

## Log of what was done
- 2026-12-02 hero-demo-agent: Hero v2 (eyebrow, large headline, beam, lg CTA, two audience cards, `Reveal`). New `src/components/demo` (DemoStage client, DemoMock, BrowserFrame/PhoneFrame) with code-drawn invented SaaS and product-site samples, label "Sample data, self-initiated demo". Walkthrough is static by default; Play/Prev/Next are user-controlled, Play hidden under reduced motion, no transition under reduced motion. Copy in `src/content/hero.ts` and `src/content/demo.ts`. `media.ts` and `page.tsx` not changed: Hero shows real `hero-screen` / `hero-screen-mobile` as soon as they are publishable, else the demo. eslint clean on owned files; tsc clean for owned files (one unrelated error in `enquiry/EnquiryForm.tsx:320`). `npm run build` NOT run (shared .next); 360px/200% zoom and theme checks still need a browser pass.

## Handoff notes
Keep the existing `Hero` export name and `hero-title` heading id (both kept). `heroContent.audienceLinks` replaced by `audienceCards` (nothing else used it). Open: run build and a visual 360px / 200% zoom / dark check (010/011). Frames are `role="img"` with sample-data labels; controls are real buttons.
