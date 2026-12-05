# 008 Analytics event stubs (disabled until confirmed)

- **Title:** Analytics event stubs (disabled until confirmed)
- **Status:** done
- **Owner agent:** forms-analytics-agent
- **Files it may touch:**
  - `src/lib/analytics/**`
  - `src/content/analytics.ts (new)`
- **Depends on:** 000

## Description
Typed event API: work_viewed, live_demo_opened, brief_started, enquiry_accepted. Provider-agnostic track() that is a no-op while analytics.enabled is false and provider unconfirmed. Payload types must forbid free text: enumerated properties only (e.g. service slug, case slug). Never include enquiry text, email, name, or URL query. No cookie banner or script loaded. Document how to wire a provider and the consent considerations. Do not count CTA clicks as leads.

## Acceptance criteria
- [ ] Disabled by default, no network requests
- [ ] Types prevent arbitrary strings in payloads
- [ ] enquiry_accepted only fires after server acceptance
- [ ] Documented in a header comment and README addition (analytics section only)

## Log of what was done
- 2026-12-02 forms-analytics-agent: added `src/content/analytics.ts` (enabled:false, provider:"none"), `src/lib/analytics/index.ts` (typed `track()`, `setAnalyticsSink`, branded `Slug` via `asSlug`), `src/lib/analytics/README.md`. Verified tsc/lint clean. Root README analytics section not added (README.md is outside my file list); see `src/lib/analytics/README.md`.

## Handoff notes
Call sites for integrators (use `track` from `@/lib/analytics`, client components only, with `asSlug(slug)` and skip if null): `work_viewed` when a case becomes visible/opened (task 002 work block); `live_demo_opened` on "View the build"/live link click (task 002); `brief_started` and `enquiry_accepted` are already wired in EnquiryForm. A provider needs a sink registered with `setAnalyticsSink()` plus flipping the flags in `src/content/analytics.ts`.