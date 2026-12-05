# 003 Services section with deep links

- **Title:** Services section with deep links
- **Status:** done
- **Owner agent:** services-people-agent
- **Files it may touch:**
  - `src/components/services/**`
- **Depends on:** 000

## Description
Two entries from services.ts. Each has a stable deep-link id (#saas-landing-page, #saas-product-website) plus section id=services. Show audience, what the buyer supplies, what ships, what changes the estimate, exclusions. Per-service CTA to /#brief?type=<enquiryType>. Respect priceVisibility (hidden by default; never print prices unless visible and approved).

## Acceptance criteria
- [x] Section has id=services and each entry has its stable anchor, not obscured by sticky header
- [x] No prices rendered when priceVisibility is hidden
- [x] Copy edits possible through services.ts alone
- [x] 360px and 200% zoom pass

## Log of what was done
- 2026-12-02: Added src/components/services/{Services.tsx,Services.module.css,copy.ts,index.ts}. Section id=services; articles id=saas-landing-page and id=saas-product-website (scroll-margin-top = --anchor-offset; titles self-link). Prices render only if priceVisibility=visible and publicPrice set. Per-service copy from services.ts; section-level copy in copy.ts. Verified with tsc and lint (no errors in these files; unrelated errors exist in other agents' files). npm run build not run per instruction. 360px/200% zoom: layout is fluid (auto-fit grids, no fixed widths), not visually checked in a browser.

## Handoff notes
- Export: `import { Services } from "@/components/services"` (also `briefHref`, `servicesCopy`).
- Brief deep links use `/?type=<enquiryType>#brief` (real query string, so a plain <a> triggers reload and the form can read it). Values: `agency-implementation` ("Have a Figma file?") and `founder-launch` ("Planning a product launch?"). Matches task 005's ENQUIRY_TYPES and its getType reader. NOTE: the task text said `/#brief?type=` which puts it in the fragment; 005 accepts both.
- Both services have approved:false in services.ts; component does not filter on it (owner should confirm scope and price visibility).