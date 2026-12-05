# 007 Asset manifest and asset request message

- **Title:** Asset manifest and asset request message
- **Status:** done
- **Owner agent:** seo-assets-agent
- **Files it may touch:**
  - `docs/ASSET_MANIFEST.md`
  - `docs/ASSET_REQUEST.md`
- **Depends on:** 000

## Description
Create the manifest table (key, supplied path/URL, intended placement, alt text, permission, status) seeded from src/content/media.ts and brief candidates (Intelliax landing page, real-estate landing page, GyanSetu AI, Apna Vaidya, School ERP: verify role, rights and relevance; remove personal/student/patient/confidential data). Write the short asset request message from the brief's suggested text, adjusted after inspecting the repo. List open owner questions: CadenceWorks original, logo SVG, strongest example plus contribution and permission, walkthrough, brand colors, copy, inbox, booking link, team photos, public scope and price.

## Acceptance criteria
- [x] Manifest covers every media key in src/content/media.ts
- [x] Request message is short and copyable
- [x] Every row has permission and status

## Log of what was done
- 2026-12-02 seo-assets-agent: created docs/ASSET_MANIFEST.md (covers hero-screen, hero-screen-mobile, brief items, 5 unverified candidates, open questions) and docs/ASSET_REQUEST.md (brief message plus domain and social image asks).

## Handoff notes
Documentation only. Keep manifest updated when media.ts changes.
