# 002 Selected work block and /work/[slug] case template

- **Title:** Selected work block and /work/[slug] case template
- **Status:** done
- **Owner agent:** work-agent
- **Files it may touch:**
  - `src/components/work/**`
  - `src/app/work/**`
  - `src/content/work.ts (data shape additions only, coordinate in log)`
- **Depends on:** 000

## Description
Build the selected-work block (id=work): descriptive title, visible screen, buyer task, Rakshit's exact contribution, 'View the build'. Build /work/[slug] with the case template: audience and problem, supplied design or starting state, implementation constraint, one decision with captioned screen, mobile and desktop result, live link/test/handover evidence, enquiry CTA. Use generateStaticParams from getPublishedWork(isProduction). In production, unapproved cases produce 404 and are not linked. Placeholders labeled in dev only.

## Acceptance criteria
- [x] Block exports a component for page.tsx composition and has id=work
- [x] Unpublished/unapproved work excluded from links, routes and production output
- [x] Handles long titles, portrait screenshots and missing optional media
- [x] Full-screen view for detailed screens (accessible, keyboard closable)
- [x] No invented testimonials, metrics or clients; measured claims show source and period

## Log of what was done
- 2026-12-02 work-agent: added src/components/work/{lib.ts,WorkScreen.tsx,SelectedWork.tsx,CaseTemplate.tsx,index.ts,work.module.css}; src/app/work/[slug]/page.tsx (generateStaticParams + dynamicParams=false from getPublishedWork(isProduction), generateMetadata helper). src/content/work.ts: added optional audience, problem, startingState, constraint, decision to WorkCase and filled them on the placeholder entry (shape additions only). Checks: tsc clean for my files (remaining error is src/components/media/Media.tsx, not mine), lint clean. npm run build and 360px/200% visual checks NOT run (instructed to skip build); needs task 010.

## Handoff notes
Component name: `SelectedWork` (import { SelectedWork } from "@/components/work"; renders id="work", returns null when no visible work, so page.tsx/header/hero links to #work should be conditional in production). Also exports CaseTemplate, caseHref, getVisibleWork (use getVisibleWork for sitemap in task 006; WorkCase type is exported from src/content/work.ts, not content/index.ts). Original note: Export <SelectedWork /> from src/components/work/index.ts. Metadata for case pages is added by task 006 via an exported generateMetadata helper.

