# 014 Work showcase and services cards

- **Title:** Work showcase and services cards
- **Status:** review
- **Owner agent:** work-services-agent
- **Files it may touch:**
  - `src/components/work/**`
  - `src/components/services/**`
  - `src/content/work.ts`, `src/content/services.ts`
- **Depends on:** 012 (013 for demo screens, optional)

## Description
Work: featured case with device toggle (desktop/mobile), before/after Figma-to-build comparison, one-decision caption, full-screen viewer (accessible dialog, Escape, focus return). Still hidden in production until a case is approved; the demo is labelled self-initiated. Services: two cards with icons and tabs "you bring / we ship / changes the estimate", plus a comparison strip. Prices stay behind the approval flag. Keep the `#work` and `#services` section ids and the `/work/[slug]` template working.

## Acceptance criteria
- [ ] Device toggle and before/after are keyboard operable with visible state, no hover-only actions
- [ ] Full-screen viewer traps focus, closes on Escape, restores focus
- [ ] No invented clients, testimonials, metrics or prices
- [ ] Section ids `work`, `services` and service slugs unchanged
- [ ] 360px, 200% zoom, light and dark checked
- [ ] lint, tsc, build pass

## Log of what was done
- 2026-12-02 work-services-agent: Work: new `WorkShowcase.tsx` (device toggle with aria-pressed, native-dialog full-screen viewer, Figma-to-build range-input slider that falls back to stacked screens without JS, one captioned decision) + `showcase.module.css`; `SelectedWork.tsx` rebuilt on ui primitives (raised band, section id `work` kept). Services: `Services.tsx` rebuilt (two cards, icons, `ServiceTabs.tsx` ARIA tabs with arrows/Home/End, comparison table in a focusable scroll region), `Services.module.css`; ids `services` and slug anchors kept; price shown only when priceVisibility visible. Copy added in `src/content/work.ts` (`workCopy`, optional `compare` field on WorkCase, placeholder compare entry) and `src/content/services.ts` (`servicesUi`). Demo screens (013) not present: uses placeholder media keys. `npx tsc --noEmit` and eslint on owned dirs clean; build not run per instruction; 360px/200% zoom/light-dark not visually checked.

## Handoff notes
Do not edit `src/components/ui`; request changes via a new task.
- Pending: when 013 lands, point `compare`/`assets` media keys at demo screens (media.ts is not owned here). Visual QA at 360px, 200% zoom, light/dark and `npm run build` still to run. Pre-existing tsc error seen once in `EnquiryForm.tsx` (not ours; later tsc run was clean).
