# 006 SEO, metadata, sitemap, robots, preview noindex

- **Title:** SEO, metadata, sitemap, robots, preview noindex
- **Status:** done
- **Owner agent:** seo-assets-agent
- **Files it may touch:**
  - `src/app/sitemap.ts`
  - `src/app/robots.ts`
  - `src/lib/seo/**`
  - `src/app/opengraph-image* (if approved image)`
  - `src/app/layout.tsx (metadata export only)`
- **Depends on:** 000

## Description
Original titles and descriptions, metadataBase and canonical from site.domain only when confirmed (empty domain = no canonical, flag in log). Sitemap lists only the homepage and published, approved cases. robots disallows everything unless NEXT_PUBLIC_DEPLOY_ENV=production; preview always noindex (meta and X-Robots header via next.config headers if needed, coordinate in log). Social image only when approved. Export generateMetadata helpers for case pages.

## Acceptance criteria
- [x] Unpublished work absent from sitemap, metadata and routes
- [x] Preview: robots disallow and noindex
- [x] Production: canonical set only when domain confirmed
- [x] Titles and descriptions are original, not placeholder text

## Log of what was done
- 2026-12-02 seo-assets-agent: added src/lib/seo/index.ts (baseMetadata, caseMetadata, canonicalFor, getSiteOrigin, getCaseBySlug, isCasePublic, socialImage), src/app/sitemap.ts, src/app/robots.ts. layout.tsx: replaced the `metadata` export with `baseMetadata()`, removed now-unused `site` import and `isProduction` const, added `import { baseMetadata } from "@/lib/seo"`. next.config.ts NOT touched (meta robots noindex covers preview; X-Robots-Tag header optional follow-up).
- site.domain is empty: no metadataBase, canonical or sitemap URLs emitted (sitemap returns [] until domain confirmed and production). Flagged.
- Social image is a placeholder flagged pending owner approval (socialImage.approved=false), no og:image emitted.
- Checks: tsc and lint clean for my files. Remaining tsc errors in src/components/media/Media.tsx belong to another task. Build not run per instruction.

## Handoff notes
Layout edits limited to the metadata export. next.config.ts header edits need a log entry.

Case pages: `export async function generateMetadata({params}){ return caseMetadata((await params).slug) }` and use `getCaseBySlug` to 404 unpublished slugs. WorkCase type is imported from @/content/work (not re-exported by @/content; consider adding to index.ts). Open: confirm faropaso.com, approve social image.
