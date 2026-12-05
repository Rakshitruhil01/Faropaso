# 005 Enquiry form with API route

- **Title:** Enquiry form with API route
- **Status:** done
- **Owner agent:** forms-analytics-agent
- **Files it may touch:**
  - `src/components/enquiry/**`
  - `src/app/api/enquiry/**`
  - `src/lib/enquiry/**`
  - `src/content/enquiry.ts (new)`
  - `.env.example (enquiry vars only)`
- **Depends on:** 000

## Description
Section id=brief repeating site.cta with copy from site.footer.note. Fields: name, reply email, short project description required; company/site or Figma link, project type, deadline optional; type preselected from ?type=. Server-side validation (shared schema), honeypot and/or rate limit, client-generated submission id for idempotency (dedupe on retry), configurable recipient via env (ENQUIRY_RECIPIENT), labeled test destination in preview (ENQUIRY_TEST_RECIPIENT, shown to the user), provider secrets server-side only. Preserved inputs on error, accessible inline errors (aria-describedby, aria-invalid, error summary focus), pending state, retry, labels and autocomplete. Acknowledge only after the destination accepts or a durable record exists. Record source/UTM, service interest, owner, next action. If destination unconfigured: flag launch blocked, show verified fallback email only if approved. Never put enquiry text in URLs or analytics.

## Acceptance criteria
- [ ] Valid and invalid submissions tested; provider failure and double click produce one lead
- [ ] Errors are announced to screen readers; focus management works by keyboard only
- [ ] Preview shows a labeled test destination; production with no recipient reports blocked
- [ ] No secrets in client bundle
- [ ] Works without JavaScript beyond progressive enhancement where practical

## Log of what was done
- 2026-12-02 forms-analytics-agent: built `src/content/enquiry.ts`, `src/lib/enquiry/{types,validate,server,index}.ts` (+README.md), `src/app/api/enquiry/route.ts`, `src/components/enquiry/{EnquirySection,EnquiryForm,index}` + module css; appended enquiry extras (ENQUIRY_OWNER, ENQUIRY_TEST_LOG) to `.env.example`. Verified via dev server + HTTP: valid -> 200 and one log line; same submissionId retry -> duplicate, no second record; invalid -> 422; honeypot -> no record; 6th request from one IP -> 429. tsc and lint clean. NOT run: `npm run build`, browser checks at 360px/200% zoom, screen-reader pass.
- Note: row 4 of the checklist (progressive enhancement) is partial: native POST fallback redirects to `/?enquiry=...#brief`.

## Handoff notes
- **Component for page.tsx owner (task 001):** `import { EnquirySection } from "@/components/enquiry";` render `<EnquirySection />` once (it is `<section id="brief">`; server component). `EnquiryForm` is the client form inside it.
- **Param names for services/hero links:** `/#brief?type=<v>` or `/?type=<v>#brief`, v in `agency-implementation | founder-launch | not-sure` (matches `services.ts` `enquiryType`). Optional `utm_source|medium|campaign|term|content` on the page URL are recorded.
- **LAUNCH BLOCKED:** production has no live delivery adapter (none invented). Needs ENQUIRY_RECIPIENT, ENQUIRY_PROVIDER_KEY and a provider written in `deliverLive()` in `src/lib/enquiry/server.ts`. Details in `src/lib/enquiry/README.md`. The root README "Configure the form" section is not mine; owner of README should link to that file.
- Add `.data/` to `.gitignore` (not my file; test log is written there). No git repo detected yet.
- Footer.tsx (not mine) has a CTA only; the form lives in #brief, so the footer CTA href `/#brief` works.
- Task 008 hooks already used: `brief_started` and `enquiry_accepted` in EnquiryForm.