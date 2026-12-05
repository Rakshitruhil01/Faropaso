# Analytics stubs (task 008)

Disabled by default (`src/content/analytics.ts`). `track()` is a no-op: no script, cookie or network request. Events: `work_viewed`, `live_demo_opened`, `brief_started`, `enquiry_accepted` (fires only after server acknowledgement). Payloads are enumerated or branded slugs only (`asSlug()`); no names, emails, text or URL queries. See the header comment in `index.ts` for wiring a provider and consent notes. CTA clicks are not leads.


## Consent gate (task 018)

Tracking needs all of: NEXT_PUBLIC_ANALYTICS_PROVIDER=custom at build, an adapter returned by loadAnalyticsAdapter() (dapter.ts, returns null today, so no provider is wired) and the visitor's consent (consent.ts, localStorage key aropaso-analytics-consent). The notice (src/components/consent) only renders when a provider is configured, so with none configured nothing is shown or stored.
