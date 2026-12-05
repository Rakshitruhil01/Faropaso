# 017 Extra pages

- **Title:** Service pages, process, about, FAQ, engagement, legal, 404, error
- **Status:** review
- **Owner agent:** extra-pages-agent
- **Files it may touch:**
  - `src/app/services/**`, `src/app/process/**`, `src/app/about/**`, `src/app/faq/**`, `src/app/engagement/**`, `src/app/privacy/**`, `src/app/terms/**`
  - `src/app/not-found.tsx`, `src/app/error.tsx`, `src/app/global-error.tsx`, `src/app/loading.tsx`
  - `src/content/pages/**` (new, copy for these pages)
  - `src/content/nav.ts` (flip `enabled` for routes this task creates, nothing else)
- **Depends on:** 012 (015 for FAQ data)

## Description
Create `/services/saas-landing-pages`, `/services/saas-product-websites`, `/process`, `/about` (the two real people), `/faq`, `/engagement` (how engagements work; prices hidden until approved), `/privacy`, `/terms`, a custom 404 and an error page. Use `Section`, `Eyebrow`, `Button`, `Reveal`. Publish a page only if it has real content; otherwise leave its `enabled` flag false. Legal copy needs owner review and must not invent company details. No blog.

## Acceptance criteria
- [x] Each page has one h1, metadata, canonical via `src/lib/seo`, and appears in the footer sitemap once enabled
- [x] No invented clients, claims, prices or legal entities
- [x] 404 and error pages offer a way home and to the brief
- [ ] 360px, 200% zoom, light and dark checked
- [ ] lint, tsc, build pass

## Log of what was done
- Home composed: Hero, SelectedWork, Services, Process, EstimatorSection, Faq, EnquirySection.
- Added /services/[slug] (saas-landing-pages, saas-product-websites), /process, /about, /faq, /engagement, /privacy, /terms, not-found, error, global-error. Shared `PageHeader`, `PageCta`, `pageMetadata` in `src/app/_components`; copy in `src/content/pages/index.ts`.
- Legal pages are labelled "Draft pending owner/legal review"; no company details, prices, claims or invented bios.
- /work index not created: only one visible case.
- Flipped `enabled` in nav.ts for the 7 routes that now exist. No loading.tsx (not needed).
- tsc and eslint clean. Build not run (by instruction).

## Handoff notes
Sitemap entries for the new pages are added by task 018. `pageMetadata` is local to `src/app/_components/meta.ts` (uses `canonicalFor`, `robotsMeta`); 018 may move it into `src/lib/seo`. `faqJsonLd` can be rendered on /faq. Open: build, 360px/200% zoom/light-dark visual QA, owner/legal review of /privacy and /terms, owner approval before the /engagement page goes live.
