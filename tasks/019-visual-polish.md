# 019 Visual polish and temporary stock media

- **Status:** review
- **Owner agent:** visual-polish-agent
- **Depends on:** 012-017

## What was done
- Rewrote `Faropaso-Cursor-Brief.md` as a short practical brief.
- Home page simplified to: hero, selected work, services, process and team, FAQ (6 of 11, links to /faq), enquiry. The scope estimator stays on `/process` only.
- Hero: audience cards replaced by two small text links; new three-photo "How a build comes together" strip.
- Selected work: placeholder copy replaced with an honest, labelled sample case (Tidemark, self-initiated, sample data). Static code-drawn mock over a desk photo instead of a second copy of the hero demo. Empty Figma-compare and decision placeholders removed from the homepage. Single "View the build" action.
- Services: removed the duplicate "Side by side" table, which overflowed on mobile.
- Process: team and timing now sit beside a photo instead of two floating boxes.
- FAQ: two-column layout on desktop.
- About: wide photo under the page header.
- Stock media: `stockMedia` in `src/content/media.ts` (alt, credit, `permission: "temporary-stock"`); new `Photo` component; `isDisplayable()` helper; `images.unsplash.com` added to `remotePatterns`. All URLs verified 200. No faces, so nothing reads as the team or a client.
- Screenshots: `docs/screenshots/home-desktop-1440.png`, `home-desktop-1440-dark.png`, `home-mobile-390.png`.
- `npm run lint`, `npx tsc --noEmit`, `npm run build`: all pass.

## Handoff notes
- The work case is still `status: "draft"`, so production hides Selected work and the "See a working example" link. Owner decides whether to publish the sample (set `status: "published"`, `publicationApproved: true`) or wait for a real case.
- The "Product site" sample in `src/content/demo.ts` (task 013) is a desk lamp, which is off-message for a SaaS studio. Suggest a SaaS product-site sample.
- Replace stock photos with owner media before launch; photographer credits not yet recorded.
- `metadataBase` warning in the build stays until the domain is confirmed (task 018).
- No background video added; optional for later.
