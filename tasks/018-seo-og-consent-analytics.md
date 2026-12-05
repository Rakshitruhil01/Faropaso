# 018 SEO, OG images, JSON-LD, consent and analytics gating

- **Title:** SEO, OG images, JSON-LD, consent notice, analytics gating
- **Status:** review
- **Owner agent:** seo-consent-agent
- **Files it may touch:**
  - `src/lib/seo/**`, `src/lib/analytics/**`
  - `src/app/sitemap.ts`, `src/app/robots.ts`
  - `src/app/opengraph-image.tsx`, `src/app/**/opengraph-image.tsx` (new)
  - `src/components/consent/**` (new), `src/content/analytics.ts`, `src/content/consent.ts` (new)
  - `src/app/layout.tsx` (mount the consent component and JSON-LD only)
- **Depends on:** 012 (013 to 017 for the pages it describes)

## Description
Dynamic OG images (text and mark only, no invented proof), JSON-LD (Organization, Service, FAQPage using data from task 015), sitemap including enabled routes from `src/content/nav.ts` and published cases, a consent notice and analytics that load only after consent and a confirmed provider (still disabled until the owner confirms one). Preview deployments stay noindex.

## Acceptance criteria
- [ ] OG image renders per page and the social image is set in metadata
- [ ] JSON-LD validates and contains only real, approved facts
- [ ] No analytics script or network call before consent; declining works and is remembered
- [ ] Consent notice is keyboard operable, not a blocking modal, does not obscure focus
- [ ] Sitemap lists only enabled routes
- [ ] lint, tsc, build pass

## Log of what was done
- 2026-12-02 seo-consent-agent: OG/twitter image routes (`src/app/opengraph-image.tsx`, `twitter-image.tsx`, shared `src/lib/seo/og.tsx`): brand text mark + approved tagline only; `ogConfig.approved=false` flags owner approval pending. JSON-LD (`src/lib/seo/schema.ts`, `JsonLdScript.tsx`): Organization (name/description/url only when domain set) on `/`, Service on `/services/[slug]`, FAQPage via `faqJsonLd` on `/faq`; no sameAs/address/phone. `pageMetadata` moved to `src/lib/seo/page-metadata.ts` (old `_components/meta.ts` removed; imports updated in 017 pages; one-line JsonLd additions to `/`, `/faq`, `/services/[slug]`). Sitemap: home + enabled `nav.ts` routes (anchors collapsed) + published approved cases; empty in preview or without domain; canonical only with confirmed domain in production. Consent: `src/components/consent/ConsentNotice` (non-modal region, equal Accept/Decline, choice in localStorage `faropaso-analytics-consent`) mounted in layout after Footer; theme script untouched. Renders only when `NEXT_PUBLIC_ANALYTICS_PROVIDER=custom`. `track()` now also requires consent; adapter hook `src/lib/analytics/adapter.ts` returns null (no provider invented). Demo wiring: new optional `WorkCase.sampleDemo` (set on the placeholder case, still draft/unapproved); `WorkShowcase` and `CaseTemplate` show the labelled `DemoStage` when no real screenshot exists; `media.ts` unchanged (no demo image assets, permissions stay pending). Verified with tsc and eslint clean, and a dev-server check of meta tags, OG route (200 image/png), JSON-LD. `npm run build` not run per instruction; visual/keyboard check of the consent notice not done (needs a provider env to show).

## Handoff notes
Needs owner decisions: domain, analytics provider (and adapter), legal text (017), OG image approval (`ogConfig.approved`). Sitemap is intentionally empty until the domain is set and `NEXT_PUBLIC_DEPLOY_ENV=production`. FAQPage is emitted only on `/faq` (home shows the FAQ visibly but is not duplicated). Edits outside owned files: `src/components/work/{WorkShowcase,SelectedWork,CaseTemplate}.tsx` (sampleDemo only) and `src/content/work.ts`. Still open: build, consent notice visual and keyboard check with a provider env set.
