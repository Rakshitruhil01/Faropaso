# Enquiry form: operations notes (task 005)

- Section: `EnquirySection` (`src/components/enquiry`), `id="brief"`. API: `POST /api/enquiry`.
- Modes (`src/lib/enquiry/server.ts`): **test** (preview; appends to `.data/enquiries.test.jsonl` or `ENQUIRY_TEST_LOG`; labeled on the form; not durable on serverless disks, failure = rejected, never falsely acknowledged), **live**, **blocked**.
- **LAUNCH BLOCKED until:** `NEXT_PUBLIC_DEPLOY_ENV=production` has `ENQUIRY_RECIPIENT` and `ENQUIRY_PROVIDER_KEY` set AND a real adapter is assigned to `liveAdapter` in `src/lib/enquiry/delivery.ts` (none is wired; no provider invented). The adapter may implement `sendAutoReply`, which receives the `buildAutoReply()` text from `templates.ts` (copy in `src/content/enquiry.ts`); nothing is sent otherwise. Until then production shows a fallback message (plus the email only if `site.contacts.emailApproved`) and the API returns 503 and logs "LAUNCH BLOCKED".
- Rate limit is per server instance (5 per 10 min per IP); use a shared store/edge limit in production.
- Each record: submission id (retry dedupe), UTM + referrer host, service interest, owner (`ENQUIRY_OWNER`, default Rakshit to 6 Dec 2026 then Somdev), next action.
- Enquiry text is never sent to analytics or put in URLs (no-JS fallback redirects only with `?enquiry=sent|invalid|failed|limited|unavailable`).
- v2 (task 016): 3-step form with JS (progress, per-step validation, focus moves to the error summary or step heading); without JS all steps render and the form posts normally. Optional `scope` field (max 2000) is prefilled from the estimator via `src/components/estimator/handoff.ts` (`?scope=CODE` or sessionStorage) and cleared after a confirmed send. `reference` accepts plain text or an `https://` link (Figma or any site); other schemes, http and credentials are rejected.
- Preselect: `/#brief?type=<value>` or `/?type=<value>#brief`; values `agency-implementation`, `founder-launch`, `not-sure`.
