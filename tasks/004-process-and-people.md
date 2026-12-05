# 004 Process and people block

- **Title:** Process and people block
- **Status:** done
- **Owner agent:** services-people-agent
- **Files it may touch:**
  - `src/components/process/**`
  - `src/content/team.ts (new)`
- **Depends on:** 000

## Description
Three-step process: review inputs and agree acceptance criteria; share responsive staging build; consolidated feedback, form test, deploy, hand over source and access. One short block introducing two real people (Rakshit builds and reviews feasibility; Somdev handles discovery and communication). Names/roles/photos come from team.ts with approval flags; no invented bios or photos. Do not publish dates for Somdev's start or internal targets.

## Acceptance criteria
- [x] Content lives in typed modules with approval flags
- [x] States who reviews the brief and who builds
- [x] Missing photos use a text-only layout
- [x] No private commercial context in copy

## Log of what was done
- 2026-12-02: Added src/content/team.ts (Person type, team, peopleCopy, processCopy with approved/photoApproved flags) and src/components/process/{Process.tsx,Process.module.css,index.ts}. Three steps from the brief; one people block (id=team) with Rakshit (builds, reviews brief) and Somdev (introductions, discovery). No photos, bios, dates or financial details; text-only when photoSrc is null or not photoApproved. tsc and lint clean for these files; build not run per instruction; no browser check at 360px/200%.

## Handoff notes
- Export: `import { Process } from "@/components/process"` renders section id=process with people block id=team. Suggested order: Hero, Work, Services, Process, Brief.
- Owner to confirm: names/role wording (approved:true set from the owner's instruction) and photo permission (photoApproved false).
- Somdev's start date deliberately not published.