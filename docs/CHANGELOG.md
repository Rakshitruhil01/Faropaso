# Changelog

## 2026-12-12 (branch gpt-20261212-p0-clarity)
- Hero: the offer is now the h1 ("We design & build SaaS websites."), "Hello, we're FAROPASO." is its eyebrow, the lens sphere sits in its own right-hand column and still travels to the full stop of "convert.". No 100vh; height follows content.
- Navigation: one bar (Our Work, Services, Process, About + Start a Project). "Engagement" is now "Scope & Timeline" (footer, page index). Menu locks page scroll, restores focus, closes on resize. Hash arrivals (/#capabilities) re-align after the scenes are measured.
- CTAs: "Start a Project" everywhere that opens /talk; "View Our Work" (/projects) replaces "See it in action"; Tidemark link is "View Sample Website". Shared `PrimaryCta` / `GhostCta` in `components/onda/parts.tsx`.
- Selected work: placeholder "Next slot" cards removed; five labelled concept cards (Tidemark + four /projects cases) with "View All Projects". /projects cards say "Concept Project".
- Contact: `src/content/contact.ts` is the single source. Placeholder phone and street address removed; optional fields render only when set.

## 2026-12-11
- Privacy and Terms pages rewritten in plain words (eight and nine sections), with the draft banner removed and the contact email taken from `src/content/footer.ts`. Needs a lawyer's review before launch.
- Project pages: one font family, plain-language copy, no underline effects, no Sample labels or extra buttons on photos. Added a Branding section (with brand kit) and a Website Design and Development section, moved the process photo before "Our process", and added a right-to-left photo strip before "Other projects".
- Footer (all pages): new `SiteFooter` with a large "Let's talk" heading, email, phone and address (placeholders), readable link columns and a slow violet glow that fades up into the section above. Removed "Bye", the old `Footer`, `OndaFooter`, the quick-email box and their styles.
- Projects section: "Projects" link in the Onda navigation, /projects (five-card index) and /projects/[slug] (case page: pinned left titles, 388:879 grid, step accordions, stats, results, other cases). Reuses the home OndaNav and OndaContact. Sample content and stand-in photos in src/content/projects.ts.
- onda.js scene scripts now return early when their section is missing, so the script can run on non-home pages.

## 2026-12-04
- Performance pass: enabled Turbopack dev, eliminated post-hydration CLS (`FaqAccordion`, `EnquiryForm`, `WorkShowcase.Compare`) and sticky header reflows, converted internal links to `next/link`, consolidated `Reveal` to a single `IntersectionObserver`, added caching headers, `manifest.ts`, `template.tsx`, `loading.tsx`, lazy lightbox images, and stripped UTF-8 BOMs from CSS files.
