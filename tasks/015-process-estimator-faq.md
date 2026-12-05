# 015 Process timeline, scope estimator and FAQ section

- **Title:** Process timeline, scope estimator, FAQ section
- **Status:** done
- **Owner agent:** process-estimator-faq-agent
- **Files it may touch:**
  - `src/components/process/**`
  - `src/components/estimator/**` (new)
  - `src/components/faq/**` (new)
  - `src/content/team.ts` (process copy only), `src/content/estimator.ts`, `src/content/faq.ts` (new)
- **Depends on:** 012 (016 for prefill contract)

## Description
Visual process timeline (inputs, staging, feedback, deploy, handover) with "typical" working days from the brief (shown as typical, not a guarantee). Scope estimator: checklist (pages, CMS, forms, integrations, migration) that produces a plain-text scope summary, handed to the enquiry through a documented contract (query string or sessionStorage key, agreed with 016). No price output unless approved. FAQ section with an accessible accordion (button, `aria-expanded`, `aria-controls`, content in the DOM so it is readable without JS where possible). Export FAQ data for JSON-LD (task 018) and the `/faq` page (task 017).

## Acceptance criteria
- [x] Timeline readable without animation and in the reduced-motion setting
- [x] Estimator keyboard operable, outputs a summary, shows no prices
- [x] FAQ accordion follows the APG pattern; FAQ data exported from `src/content/faq.ts`
- [x] Section ids `process`, `team` unchanged
- [ ] 360px, 200% zoom, light and dark checked (not browser-verified; CSS is fluid and token-only, owner/QA 010 to confirm)
- [~] lint and tsc pass for owned files; build deliberately not run (per instruction)

## Log of what was done
- 2026-12-02 process-estimator-faq-agent: Rebuilt `Process` as a 5-stage timeline (Inputs, Staging, Feedback, Deploy, Handover) in `Section variant="sunk"`, ids `process` and `team` kept, typical 5 working days + 2 business days review shown as typical, not a guarantee. Process copy in `src/content/team.ts` (`processCopy`, `ProcessStep` gained `label`/`owner`). New `src/content/estimator.ts`, `src/components/estimator/*` (no price output), `src/content/faq.ts` (answers from the brief only), `src/components/faq/*`. tsc: only error is in `src/components/enquiry/EnquiryForm.tsx:320` (task 016 file, not mine). eslint clean on owned files.

## Handoff notes
Home page composition lines in `src/app/page.tsx` belong to 013; hand over component names here.

### Components and exports
- `import { Process } from "@/components/process"` (unchanged name; section ids `process`, `team`).
- `import { Estimator, EstimatorSection } from "@/components/estimator"`. `EstimatorSection` is a `Section` with id `estimator`; `Estimator` is the bare client component (`headingLevel` 2|3).
- `import { Faq, FaqAccordion, faqItems, faqCopy, faqJsonLd } from "@/components/faq"` (data lives in `src/content/faq.ts`). `<Faq items={faqItems.slice(0,5)} />` for a subset; `headingLevel` 2|3.
- `faqJsonLd(items?)` returns a schema.org `FAQPage` object (task 018: `JSON.stringify` it in a script tag). Answers are plain text identical to the visible text.
- Home page composition (013): add `<EstimatorSection />` before the enquiry and optionally `<Faq />`. Not added to `page.tsx` (not mine).
- Task 017: `/process` can render `Process` + `EstimatorSection`; `/faq` renders `Faq`.

### Scope handoff contract for task 016 (documented in `src/components/estimator/handoff.ts`)
- No personal data: the estimator has no free-text field, and only a short code travels in the URL.
- URL: `/?scope=p2c1f1m0i5#brief` (`p` pages 1-4, `c` cms 0-2, `f` forms 0-2, `m` migration 0-2, `i` integrations bit mask 0-15).
- sessionStorage key `faropaso.scope.v1` = `{"v":1,"code":"p2c1f1m0i5"}`, written when the user clicks "Use this in my brief".
- 016: on mount call `readScopeHandoff()` (URL first, then sessionStorage) -> `{ code, scope, summary } | null`. If the message textarea is empty, prefill it with `summary` (plain text, no price, editable). After a confirmed submission call `clearScopeHandoff()`. Never send the summary to analytics.
- Optionally strip the `scope` param with `history.replaceState` after reading.

### Open items
- Estimator and FAQ are not mounted on any page yet (013/017 composition).
- Browser checks at 360px, 200% zoom, light/dark still to do in QA (010).
- `EnquiryForm.tsx:320` has a tsc error from task 016 work in progress.
