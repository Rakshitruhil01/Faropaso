# Project State

## Stack
- Next.js 15 (App Router, Turbopack dev), React 19, TypeScript 5.6 (strict)
- CSS Modules + design tokens (`src/styles/tokens.css`, `src/styles/globals.css`), no UI/CSS framework
- Fonts: `Fraunces` (400/500/600) and `Instrument_Sans` (400–700) via `next/font/google`

## Folder Map
- `src/app/`: routes (`/`, `/about`, `/engagement`, `/faq`, `/process`, `/privacy`, `/terms`, `/services/[slug]`, `/work/[slug]`), metadata routes (`sitemap.ts`, `robots.ts`, `manifest.ts`, `opengraph-image.tsx`, `twitter-image.tsx`, `icon.tsx`, `apple-icon.tsx`), API (`api/enquiry/route.ts`), `template.tsx`, `loading.tsx`
- `src/components/`: `Header*`, `Footer`, `ThemeToggle`, `ui/` (`Button`, `Eyebrow`, `Section`, `Reveal`), `brand/`, `hero/`, `demo/`, `work/`, `services/`, `process/`, `estimator/`, `faq/`, `enquiry/`, `media/`, `consent/`
- `src/content/`: typed copy & registries (`site.ts`, `nav.ts`, `hero.ts`, `demo.ts`, `work.ts`, `services.ts`, `team.ts`, `estimator.ts`, `faq.ts`, `enquiry.ts`, `media.ts`, `analytics.ts`, `consent.ts`, `pages/`)
- `src/lib/`: `seo/` (metadata, JSON-LD, OG), `enquiry/` (validation, templates, delivery, bot guard, server), `analytics/` (consent + gated stub)
- `docs/`: `PROJECT_STATE.md`, `CHANGELOG.md`, `THEME.md`, `ASSET_MANIFEST.md`, `ASSET_REQUEST.md`

## Commands
- `npm run dev` — Next.js dev server with Turbopack (`http://localhost:3000`)
- `npm run typecheck` — `tsc --noEmit`
- `npm run lint` — `eslint .`
- `npm run build` — production build (`next build`)

## Conventions
- Server components by default; `"use client"` only on interactive leaves; dynamic-import heavy below-fold islands
- Animations use `transform`/`opacity` only, shared `--duration`/`--duration-med`/`--duration-slow`/`--ease` tokens, respect `prefers-reduced-motion`
- Progressive enhancement via `<noscript>` attribute rules in `layout.tsx` (zero post-hydration CLS)
- Publishing gates: never invent facts/copy/testimonials; unapproved assets/contacts/env stay hidden or blocked
- Secrets read server-side from `process.env` only; never log PII

## Current Status
- Core marketing site, responsive nav, dark theme, sample demo, estimator, FAQ, multi-step brief form, and perf pass complete
- In progress: Phase 1–3 launch foundation, conversion, and signature showcase features
- Blocked on owner input: confirmed `domain`, `bookingUrl`, email provider keys, webhook URL, Turnstile keys, real photography/case assets
