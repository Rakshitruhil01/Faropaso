# 010 Accessibility and QA pass

- **Title:** Accessibility and QA pass
- **Status:** todo
- **Owner agent:** unclaimed
- **Files it may touch:**
  - `docs/QA.md`
  - `src/components/Header*`
  - `src/components/Footer*`
  - `src/styles/globals.css (a11y fixes only)`
- **Depends on:** 001, 002, 003, 004, 005

## Description
Run the brief's release acceptance: 360px, tablet, wide, 200% zoom, keyboard-only, visible focus, contrast (docs/THEME.md), reduced motion, screen-reader labels/errors, no horizontal overflow, no obscured anchors or hover-only actions. Check every nav, CTA, case, demo and fallback link. Record results in docs/QA.md and fix or file issues as new task files. Integrator for page.tsx conflicts.

## Acceptance criteria
- [ ] docs/QA.md lists tested journeys and results
- [ ] All blockers fixed or filed as tasks
- [ ] Cold-visit and partner-DM journeys verified on mobile

## Log of what was done
- (empty)

## Handoff notes
Run after sections land. Do not edit other tasks' component folders; file a task or note instead.
