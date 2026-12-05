# Faropaso website

Next.js (App Router, TypeScript), Vercel-compatible. Styling: CSS variables plus CSS Modules. Design decisions: [`docs/THEME.md`](docs/THEME.md). Work is coordinated through [`tasks/`](tasks/README.md).

## Preview
```
npm install
npm run dev        # http://localhost:3000
npm run lint
npx tsc --noEmit
npm run build && npm start   # production check
```
Copy `.env.example` to `.env.local`. By default the site is a **preview**: `noindex`, test enquiry destination. Set `NEXT_PUBLIC_DEPLOY_ENV=production` only for the live deployment.

## Where things live
- `src/content/`: typed content (site, services, work, media). Edit copy here, not in JSX.
- `src/components/`, `src/app/`: layout and components.
- `src/styles/tokens.css`: colors, type scale, spacing, radius, widths.
- `public/media/`: owner-supplied images.

## Replace the logo
Now a plain text wordmark from `site.brand.name`. When artwork arrives: put the SVG at `public/brand/faropaso.svg`, set `site.brand.logoSrc` to `"/brand/faropaso.svg"` in `src/content/site.ts`, and render it in `Header.tsx` (the wordmark text stays as the accessible name).

## Edit an offer
Edit the entry in `src/content/services.ts` (inputs, deliverables, estimateFactors, exclusions). Set `approved: true` only after owner review. Prices stay hidden (`priceVisibility: "hidden"`) until the owner approves a public price; then set `"visible"` and `publicPrice`.

## Publish a case
1. Add images to `public/media/work/` and register them in `src/content/media.ts` (real `width`, `height`, `alt`, `permission: "approved"`, `placeholder: false`).
2. Add or edit a record in `src/content/work.ts`. Set `publicationApproved: true` and `status: "published"` after the owner confirms role, rights and that no personal or confidential data is visible.
Unapproved cases show as labeled placeholders in development only; they are excluded from routes, links, metadata and the sitemap in production.

## Configure the form
The enquiry form (`#brief`, `POST /api/enquiry`) is built and tested in preview. Full operating notes: [`src/lib/enquiry/README.md`](src/lib/enquiry/README.md). Variables (see `.env.example`): `ENQUIRY_RECIPIENT` (live inbox, configurable so any teammate can receive), `ENQUIRY_PROVIDER_KEY` (server-side only), `ENQUIRY_TEST_RECIPIENT`, `ENQUIRY_OWNER`, `ENQUIRY_TEST_LOG`. In preview, enquiries append to `.data/enquiries.test.jsonl` (git-ignored) and the form says it is a test. In production **no delivery adapter is wired yet**: the form is replaced by a fallback message and the API returns 503 until a provider is chosen, `deliverLive()` is implemented and `LIVE_ADAPTER_WIRED` is set. Preselect the project type with `/?type=agency-implementation#brief`, `founder-launch` or `not-sure`.

## Analytics
Disabled by default: no script, cookie or request. Typed events and provider wiring are documented in [`src/lib/analytics/README.md`](src/lib/analytics/README.md).

## QA and performance
Results, untested items and launch blockers: [`docs/QA.md`](docs/QA.md), [`docs/PERFORMANCE.md`](docs/PERFORMANCE.md).
## Domain
`site.domain` is empty until faropaso.com ownership is confirmed. Canonical URLs and the public email are not configured before that.
