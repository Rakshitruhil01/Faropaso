# Changelog

## 2026-12-04
- Performance pass: enabled Turbopack dev, eliminated post-hydration CLS (`FaqAccordion`, `EnquiryForm`, `WorkShowcase.Compare`) and sticky header reflows, converted internal links to `next/link`, consolidated `Reveal` to a single `IntersectionObserver`, added caching headers, `manifest.ts`, `template.tsx`, `loading.tsx`, lazy lightbox images, and stripped UTF-8 BOMs from CSS files.
