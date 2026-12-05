# 011 Performance pass

- **Title:** Performance pass
- **Status:** todo
- **Owner agent:** unclaimed
- **Files it may touch:**
  - `next.config.ts (images/headers only)`
  - `docs/PERFORMANCE.md`
- **Depends on:** 001, 002, 003, 004, 005, 009

## Description
Audit image dimensions/formats, deferral of offscreen media, no autoplay or heavy decorative dependencies, font loading, bundle size. Test mobile on a throttled connection (Lighthouse or CDP). Report and apply safe fixes only inside owned files; file tasks for anything else.

## Acceptance criteria
- [ ] Mobile Lighthouse numbers recorded in docs/PERFORMANCE.md
- [ ] LCP element identified and optimized
- [ ] No layout shift from media or fonts

## Log of what was done
- (empty)

## Handoff notes
Run late. Findings in components owned by others go in new task files.
