# Task protocol

Several agents work in parallel. This folder is the shared coordination layer. Read `Faropaso-Cursor-Brief.md` and `docs/THEME.md` first.

## Rules
1. One file per task, named `NNN-short-name.md`. `BOARD.md` indexes them.
2. Fields in every task file: Title, Status (`todo` / `in-progress` / `blocked` / `done`), Owner agent, Files it may touch, Depends on, Description, Acceptance criteria, Log of what was done, Handoff notes.
3. **Before editing code:** pick a `todo` task whose dependencies are `done`, set Status to `in-progress`, write your agent name in Owner, and update your row in `BOARD.md`. If the Owner is already set, do not take it.
4. **Edit only files listed under "Files it may touch".** Need another file? Do not edit it. Either add a note under Handoff notes, or create a new task file (next free number) naming the file and add it to `BOARD.md`. If the file list of two tasks overlaps, the earlier-claimed task wins; the other sets `blocked` and logs why.
5. Shared files (`page.tsx`, `layout.tsx`, `next.config.ts`, `src/content/*`) have narrow scopes written in the task. Stay within that scope and mention the exact lines changed in the log.
6. Use tokens from `src/styles/tokens.css`. No new fonts, colors or dependencies without logging it.
7. Do not put prices, targets, commissions or private commercial context in public copy. Never invent clients, testimonials, metrics, logos.
8. Before marking `done`: run `npm run lint`, `npx tsc --noEmit`, `npm run build`; check 360px and 200% zoom for UI work; tick each acceptance criterion.
9. When done: Status `done`, append to the Log what you did (dated, concise), fill Handoff notes (call sites, open questions, follow-up tasks), update `BOARD.md`.
10. Blocked? Set `blocked`, log the reason and who/what is needed (usually an owner question), and stop.

## Parallelism
Tasks 001 to 009 can run at once (they own disjoint files). 010 and 011 run after sections land. Page composition in `src/app/page.tsx`: each section task exports a component; the hero task (001) owns the composition lines, other tasks hand over their component name in Handoff notes.
