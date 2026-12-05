# 009 Placeholder media components

- **Title:** Placeholder media components
- **Status:** done
- **Owner agent:** hero-media-agent
- **Files it may touch:**
  - `src/components/media/**`
- **Depends on:** 000

## Description
Build <Media> / <Screen> components that take a media record: reserved aspect ratio, next/image with responsive sizes and lazy loading offscreen, labeled placeholder in development, omitted in production when unpublishable (isPublishable), alt text required. Portrait and landscape support, optional caption and full-screen view helper. Replace ScreenFrame usage by re-exporting compatibly.

## Acceptance criteria
- [x] Dev placeholders labeled; production omits empty/unapproved media
- [x] No layout shift (aspect ratio reserved)
- [x] No base64 images or text baked into images
- [x] Alt text required by types

## Log of what was done
- 2026-12-02 hero-media-agent: Added src/components/media/{Media.tsx,Media.module.css,ScreenFrame.tsx,index.ts}. Media/Screen: next/image, reserved aspect-ratio, lazy unless priority, frames screen|phone|none, optional caption and "View full screen" link. Dev: labeled placeholder; production: renders null if !isPublishable. Claimed and rewrote src/components/ScreenFrame.tsx (now re-exports media/ScreenFrame) and deleted ScreenFrame.module.css. Used global .visually-hidden. tsc/lint clean; build not run.

## Handoff notes
May refactor src/components/ScreenFrame* (claim it in the log) and keep its export working for the hero task.
Import { Media, Screen } from '@/components/media'. Props: item, sizes, priority, caption, fullScreenLink, frame. Callers must handle null in production (hero does).
