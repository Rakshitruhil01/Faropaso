# 016 Enquiry v2 (multi-step)

- **Title:** Multi-step enquiry
- **Status:** review
- **Owner agent:** enquiry-v2-agent
- **Files it may touch:**
  - `src/components/enquiry/**`
  - `src/lib/enquiry/**`
  - `src/app/api/enquiry/route.ts`
  - `src/content/enquiry.ts`
- **Depends on:** 012

## Description
Multi-step brief with progress, file/Figma link validation, a success screen with a "what happens next" timeline, copy-to-clipboard fallback email (only when an approved email exists), an auto-reply template (text in content, not sent until delivery is configured) and a delivery adapter hook. Accept a prefilled scope summary from the estimator (task 015). Keep the honeypot and the existing API contract working without JS (plain form post fallback). Keep section id `brief`.

## Acceptance criteria
- [x] Works without JS (single-step fallback) and with JS (steps): SSR renders all steps; verified plain form POST returns 303 `?enquiry=sent`
- [x] Errors announced, focus moved, labels and hints programmatic
- [x] Link validation accepts Figma and generic https links, rejects unsafe schemes (verified via API)
- [x] No claim that a message was sent unless the API confirmed it
- [ ] 360px, 200% zoom, light and dark checked (NOT visually checked; tokens only, needs QA pass)
- [x] lint, tsc pass (build intentionally not run per instruction)

## Log of what was done
- 3 steps (About you, Your project, Details) with progress list, per-step validation, error summary, focus to summary/step heading, inputs preserved on back/failure. Required: name, reply email, message.
- New optional `scope` field, prefilled from the estimator contract in `src/components/estimator/handoff.ts`; editable; cleared after confirmed send.
- `validateReference` in `src/lib/enquiry/validate.ts` (plain text or https link; rejects javascript/data/file/mailto/http, credentials).
- Success screen: reference, "what happens next" timeline, copy-email fallback only when `site.contacts.emailApproved`. Failure state shows the email under the same condition.
- `src/lib/enquiry/templates.ts` (`buildAutoReply`), copy in `src/content/enquiry.ts`; `src/lib/enquiry/delivery.ts` exports `liveAdapter` (null) and `LiveDeliveryAdapter`. Nothing is sent.
- API re-tested with real requests: 200 valid, duplicate id returns `duplicate:true`, honeypot fake-200 with no record, 422 on bad link/http/over-long scope/missing fields, 303 on form post, 429 on 6th request, 503 in production with no adapter. Validation, honeypot, rate limit, idempotency unchanged.

## Handoff notes
Delivery to a real inbox stays blocked on owner confirmation; implement `liveAdapter` in `src/lib/enquiry/delivery.ts` once confirmed.
The estimator's handoff is read client-side on mount and after in-page clicks on links containing `scope=`. The `?scope=` param is not removed from the URL.
Task 015's `Estimator.tsx` currently fails `tsc` (`scroll` prop passed to `Button`); not mine.
