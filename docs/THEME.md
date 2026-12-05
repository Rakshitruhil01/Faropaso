# Faropaso theme: Modern Precision

Palette: warm ivory, graphite, electric lime (about 70 / 25 / 5). Source: `Faropaso-Cursor-Theme-and-Motion-Prompt.md`.

## Where things live
- Tokens: `src/styles/tokens.css` (the only place raw hex is allowed). `--color-*` names are aliases kept for older component CSS.
- Theme engine: `src/lib/theme.ts` (inline head script, `applyTheme`, View Transitions reveal) and `src/components/ThemeToggle.tsx`. State is `data-theme` (resolved) and `data-theme-pref` (system, light, dark) on `<html>`; storage key `faropaso-theme`.
- Inverse sections: `data-tone="inverse"` (rules in `src/styles/globals.css`). Work, Process, the brief section, footer, and closing page CTAs use it.
- Motion tokens: `--ease-out`, `--ease-in-out`, `--ease-spring`, `--dur-fast|base|slow`, `--stagger` in tokens.css. Helpers in `src/lib/motion.ts`, components in `src/components/motion/`.
- Disable all motion: set `NEXT_PUBLIC_MOTION=off` (adds `data-motion="off"` to `<html>`). Reduced-motion is also handled globally in globals.css.

## Rules
- Lime is a fill on ivory (with `--accent-ink` text). For text or thin lines on ivory use `--accent-text`. On dark and inverse surfaces lime may be text.
- Buttons: primary is lime with graphite text in both themes; secondary is transparent with `--border-ui`.

## Contrast (WCAG 2.x, computed from the token values)

| Theme | Pair | Ratio | Result |
|---|---|---|---|
| Light | text on bg | 16.21:1 | pass |
| Light | text-muted on bg | 5.92:1 | pass |
| Light | text-muted on surface | 6.24:1 | pass |
| Light | accent-text on bg | 5.58:1 | pass |
| Light | accent-ink on accent (button) | 15.35:1 | pass |
| Light | border-ui on bg (3:1 UI) | 3.21:1 | pass |
| Light | danger on bg | 5.94:1 | pass |
| Light | success on bg | 4.65:1 | pass |
| Light inverse | text on inverse-bg | 16.21:1 | pass |
| Light inverse | muted on inverse-bg | 7.36:1 | pass |
| Light inverse | muted on inverse-surface | 6.70:1 | pass |
| Light inverse | accent on inverse-bg | 15.35:1 | pass |
| Light inverse | border-ui on inverse-bg | 3.57:1 | pass |
| Dark | text on bg | 17.35:1 | pass |
| Dark | text-muted on bg | 7.88:1 | pass |
| Dark | text-muted on surface | 7.36:1 | pass |
| Dark | accent-text on bg | 16.43:1 | pass |
| Dark | accent-ink on accent | 15.35:1 | pass |
| Dark | border-ui on bg | 3.82:1 | pass |
| Dark | danger on bg | 8.37:1 | pass |
| Dark | success on bg | 10.48:1 | pass |
| Dark inverse | text on inverse-bg | 15.78:1 | pass |
| Dark inverse | muted on inverse-bg | 7.16:1 | pass |
| Dark inverse | muted on inverse-surface | 6.33:1 | pass |
| Dark inverse | accent on inverse-bg | 14.94:1 | pass |
| Dark inverse | border-ui on inverse-bg | 3.47:1 | pass |
