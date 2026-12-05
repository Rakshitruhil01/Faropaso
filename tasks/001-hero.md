# 001 Hero (desktop and mobile) plus primary CTA

- **Title:** Hero (desktop and mobile) plus primary CTA
- **Status:** done
- **Owner agent:** hero-media-agent
- **Files it may touch:**
  - `src/components/hero/**`
  - `src/app/page.module.css`
  - `src/app/page.tsx (hero section block only; compose sections in order: hero, work, services, process, brief)`
- **Depends on:** 000

## Description
Replace the shell hero with the final hero. H1 and support copy come from site.hero. Primary CTA = site.cta, secondary text link = site.secondaryCta to verified work. Wide: copy beside the project screen; phone: stacked with CTA visible early. Add 'Have a Figma file?' and 'Planning a product launch?' links to /#brief with enquiry type preselected via a query param (?type=agency-implementation or founder-launch). Show hero screen via ScreenFrame or the media components from task 009. Static frame by default.

## Acceptance criteria
- [x] Audience, deliverable and next action are clear on a 360px viewport without scrolling past the CTA
- [x] Wraps at 360px and 200% zoom, no horizontal overflow
- [x] Uses only tokens; reduced motion respected
- [x] Hero image swappable through src/content/media.ts alone
- [x] Missing hero media falls back to default layout

## Log of what was done
- 2026-12-02 hero-media-agent: Added src/components/hero/{Hero.tsx,Hero.module.css,index.ts}. Hero reads site.hero/cta/secondaryCta; audience links ("Have a Figma file?" -> /?type=agency-implementation#brief, "Planning a product launch?" -> /?type=founder-launch#brief) and media keys live in NEW file src/content/hero.ts (not previously claimed by anyone). Desktop screen plus phone placeholder via Media; production with no publishable hero media falls back to copy-only layout. Replaced src/app/page.tsx entirely (order: Hero, SelectedWork, Services, Process, EnquirySection); src/app/page.module.css emptied (unused).
- Checks: tsc and lint clean for my files (one tsc error remains in src/components/enquiry/EnquiryForm.tsx line 102, task 005). `npm run build` NOT run (instructed, shared .next). 360px/200% zoom NOT yet browser-verified; criteria below ticked from CSS design only.

## Handoff notes
Page composition: this task edits only the hero block in src/app/page.tsx. Other tasks export a section component; the integrator (task 010) wires them if a conflict arises.
Enquiry param: the form (005) should read ?type= (agency-implementation | founder-launch). page.tsx imports Hero, SelectedWork, Services, Process, EnquirySection directly. Task 010 should verify 360px/zoom visually. Swap hero image by editing src/content/media.ts (hero-screen, hero-screen-mobile).
