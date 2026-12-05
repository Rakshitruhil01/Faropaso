# FAROPASO — Theme System (Light + Dark) and Motion Layer
### Cursor master prompt: apply to the EXISTING website. Do not rebuild it.

---

## 0. ROLE

You are a senior design engineer (creative-developer level) working inside an existing Faropaso codebase. Faropaso is a premium, engineering-led website studio. Brand personality: **premium, confident, minimal**. Style: **editorial design with purposeful motion**.

Your job has TWO parts, and only these two:

1. **Re-theme the entire website** with the "Modern Precision" palette (warm ivory, graphite, electric lime), and **add a complete dark theme** with a theme toggle.
2. **Add a tasteful, high-performance motion layer** using current best practices.

---

## 1. HARD CONSTRAINTS (read twice)

- **Do NOT change copy/content, routes, sitemap, navigation items, section order, form fields, SEO metadata, integrations or business logic.** Only presentation (colour, type tokens, surfaces, borders, shadows) and motion.
- **Do NOT redesign layouts.** Spacing and structure stay unless a change is needed to fix contrast, overflow or a motion bug.
- Navigation stays at max 4 items + CTA (Work, Services, Process, Studio + "Let's talk ↗"). The theme toggle is a **utility control**, not a nav item (see section 5).
- **Avoid the generic AI aesthetic**: no purple/blue gradients, no glassmorphism, no glowing cards, no floating spheres/blobs, no repetitive bento grids, no neon drop-shadows, no emoji icons.
- Do not add heavy dependencies without justification. Lazy-load anything motion-related.
- Work on a new branch: `feat/theme-and-motion`. Commit in small logical steps.
- If something is ambiguous, pick the most conservative option, note it in the final report, and keep going. Do not stop to ask.

---

## 2. STEP 0 — AUDIT BEFORE EDITING

Before changing anything, inspect the repo and output a short audit:

1. Framework and styling approach (Next.js App Router / Pages, Tailwind v3 or v4, CSS Modules, styled-components, etc.). **Adapt every instruction below to what actually exists.**
2. Every place colours are defined or hard-coded (Tailwind config, `globals.css`, inline styles, SVGs, `#hex`, `rgb()`, `hsl()`, `bg-*`/`text-*` utilities, gradient strings, image overlays, shadows).
3. Existing animation code and libraries (CSS transitions, Framer Motion/Motion, GSAP, AOS, Lenis, etc.). Reuse what exists; remove duplicates that would conflict.
4. Fonts currently loaded.

Then migrate in this order: **tokens → components → sections → motion**.

---

## 3. DESIGN TOKENS (single source of truth)

Create semantic CSS custom properties. **Components must never reference raw hex values** — only tokens. Replace every hard-coded colour in the codebase with a token.

### 3.1 Light theme — "Ivory" (default for first-time visitors on light OS setting)

```css
:root,
:root[data-theme="light"] {
  color-scheme: light;

  /* Surfaces */
  --bg:            #F5F4EF;  /* warm ivory — page background (≈70% of UI) */
  --surface:       #FBFAF6;  /* raised cards, inputs */
  --surface-2:     #ECEBE4;  /* subtle bands, hover fills */
  --inverse-bg:    #161816;  /* graphite — dramatic sections (≈25%) */
  --inverse-surface:#1E211E;

  /* Text */
  --text:          #161816;
  --text-muted:    #5B5F58;  /* ≥ 6:1 on --bg */
  --text-on-inverse:#F5F4EF;
  --text-muted-on-inverse:#A3A89F;

  /* Lines */
  --border:        #DADDD4;
  --border-strong: #BFC3B8;
  --border-on-inverse:#2D312D;

  /* Accent — electric lime (≈5%) */
  --accent:        #CCFF65;  /* FILLS ONLY on light bg: buttons, highlights, markers */
  --accent-ink:    #161816;  /* text on top of lime */
  --accent-hover:  #BDF24F;
  --accent-text:   #4D6B00;  /* lime-family text/links ON IVORY (≈5.6:1) */

  /* Focus & feedback */
  --focus-ring:    #161816;
  --success:       #2F7D32;
  --danger:        #B3261E;

  /* Elevation: prefer borders over shadows */
  --shadow-sm: 0 1px 0 rgb(22 24 22 / 0.04);
  --shadow-md: 0 8px 24px -12px rgb(22 24 22 / 0.18);
}
```

### 3.2 Dark theme — "Graphite" (**this was missing from the original brief**)

Design intent: not a naive inversion. Deep, slightly warm near-black; ivory text; lime becomes a *glowing-by-contrast* accent that can finally be used as text. Depth comes from **surface steps and hairline borders, not shadows**.

```css
:root[data-theme="dark"] {
  color-scheme: dark;

  --bg:            #0E100E;  /* deeper than graphite so graphite reads as a surface */
  --surface:       #161816;  /* the brand graphite */
  --surface-2:     #1E211E;
  --inverse-bg:    #181B18;  /* "dramatic" sections stay distinct: lifted, not inverted */
  --inverse-surface:#222622;

  --text:          #F5F4EF;
  --text-muted:    #A3A89F;  /* ≥ 7:1 on --bg */
  --text-on-inverse:#F5F4EF;
  --text-muted-on-inverse:#A3A89F;

  --border:        #2A2E2A;
  --border-strong: #3A3F3A;
  --border-on-inverse:#303530;

  --accent:        #CCFF65;
  --accent-ink:    #161816;
  --accent-hover:  #DAFF8A;
  --accent-text:   #CCFF65;  /* lime IS allowed as text/links/icons on dark (≈15:1) */

  --focus-ring:    #CCFF65;
  --success:       #7BD389;
  --danger:        #FF8A80;

  --shadow-sm: none;
  --shadow-md: 0 0 0 1px rgb(245 244 239 / 0.06);
}
```

### 3.3 Colour usage rules (enforce everywhere)

| Rule | Detail |
|---|---|
| 70 / 25 / 5 | ~70% ivory/bg, ~25% graphite, ~5% lime. Lime is a *signal*, never a surface for big areas. |
| Lime on light | **Never as text or thin lines on ivory** (≈1.05:1). Use `--accent` only as a fill with `--accent-ink` text, or use `--accent-text` for text. |
| Lime on dark | May be text, icons, underlines, focus rings. |
| Buttons | Primary = lime fill + graphite text, both themes. Secondary = transparent + `--border-strong` + `--text`. |
| Selection | `::selection { background: var(--accent); color: var(--accent-ink); }` |
| Focus | `:focus-visible` = 2px solid `--focus-ring`, 3px offset. Never remove outlines. |
| Links in body copy | `--text` with a lime underline marker on hover (light: `text-decoration-color: var(--accent)` thickness 0.15em; offset 0.15em). |
| Imagery | Dark mode: `filter: brightness(.92) contrast(1.02)` on photos/screens; never invert images. Provide dark-safe variants for any logo/SVG using `currentColor`. |
| Gradients | None, except one optional 1px hairline gradient on dividers. |
| WCAG | Body text ≥ 4.5:1, large text/UI ≥ 3:1, in BOTH themes. Verify and list measured ratios in the report. |

### 3.4 Section tone system

Add `data-tone="base" | "inverse"` to sections. `inverse` uses `--inverse-bg` / `--text-on-inverse` in both themes (graphite in light mode, lifted charcoal in dark mode), so the editorial light/dark rhythm survives in both themes.

| Section | Tone |
|---|---|
| 01 Hero | base |
| 02 Positioning | base (key words get a lime highlighter-marker) |
| 03 Selected work | **inverse** |
| 04 Services | base |
| 05 Differentiation | base (cards on `--surface`) |
| 06 Process | **inverse** |
| 07 FAQ | base |
| 08 Final CTA + footer | **inverse**, with oversized type and the one lime button |

### 3.5 Typography tokens (keep from the brief; just tokenise)

- Primary: **Geist**. Heading alternative: **Space Grotesk** (only if already used). Technical labels: **IBM Plex Mono**. Load via `next/font` (or equivalent) with `display: swap`, variable weights, subset Latin, preload only the hero font.
- Hero: `clamp(2.5rem, 1.2rem + 6vw, 7rem)` (≈40–52px mobile → 80–112px desktop). Body 16–18px. Tight heading tracking (`-0.03em`), line-height 0.95–1.05 for display, 1.55 for body.
- Radii: buttons 6–10px, cards 12–16px. Max content width 1440px.
- Tokenise: `--radius-btn`, `--radius-card`, `--container`, and a modular spacing scale.

---

## 4. THEME ENGINE (no flash, no jank)

Implement a robust three-state theme: **system (default) / light / dark**.

1. **Pre-hydration inline script in `<head>`** that sets `data-theme` before first paint (read `localStorage('faropaso-theme')`, fall back to `prefers-color-scheme`). Must prevent flash of wrong theme (FOUC). With Next.js you may use `next-themes` (`attribute="data-theme"`, `defaultTheme="system"`, `enableSystem`, `disableTransitionOnChange` handled as below) — or a tiny custom script if you prefer zero dependencies.
2. Listen to `prefers-color-scheme` changes while in "system" mode.
3. Add `<meta name="theme-color">` for both schemes (`#F5F4EF` / `#0E100E`) and keep it in sync.
4. Wrap storage access in try/catch.
5. **Theme-switch animation**: use the **View Transitions API** (`document.startViewTransition`) for a circular clip-path reveal that expands from the toggle button (≈500ms, `cubic-bezier(.22,1,.36,1)`). Feature-detect; fall back to an instant switch with a short (150ms) colour transition on `background-color, color, border-color` only. **Disable all of this under `prefers-reduced-motion`.**
6. Make sure third-party embeds, form inputs, scrollbars (`color-scheme`), and any canvas/WebGL elements re-read tokens on theme change.

---

## 5. THEME TOGGLE UI

- Small, quiet icon button (sun / moon / system), 40×40 minimum hit area (44 on touch), placed **next to the "Let's talk ↗" CTA on desktop**. On mobile it lives **inside the opened menu and in the footer** (the mobile bar keeps only logo + CTA, as specified).
- `aria-label="Switch colour theme"`, `aria-pressed`/radio-group semantics for the 3 states, keyboard operable, visible focus ring.
- Icon morph animation (sun rays rotate/scale into moon crescent) ≈300ms, transform/opacity only.
- Add a tiny mono label tooltip: `THEME / SYSTEM`.

---

## 6. MOTION SYSTEM

### 6.1 Principles ("purposeful motion")

1. Motion explains hierarchy, state or continuity. If it doesn't, cut it.
2. **Animate only `transform` and `opacity`** (and `clip-path` for masks). Never animate `width/height/top/left/margin` or large `filter`/`box-shadow`.
3. Durations 200–600ms for UI; up to ~900ms only for hero/section reveals. Stagger 40–80ms.
4. Content must be **visible and usable without JS** (progressive enhancement). Do not ship CSS that hides content until JS runs; set the initial hidden state from JS (or via a `.js` class on `<html>` set by the inline head script).
5. **Zero layout shift (CLS = 0)** from animation. Reserve space; don't animate elements that change document flow.
6. **Respect `prefers-reduced-motion: reduce`**: disable smooth-scroll, parallax, pinning, marquees, magnetic effects and big movement. Keep only simple opacity fades ≤150ms. Provide this globally, not per-component.
7. Pause/stop animations when offscreen or the tab is hidden. Clean up every ScrollTrigger/listener/RAF on unmount (`gsap.context()` / `useGSAP`, or Motion's lifecycle).
8. Touch devices: no hover-only affordances, no magnetic/cursor effects (`@media (hover:hover) and (pointer:fine)`), reduced parallax.

### 6.2 Tokens

```css
:root {
  --ease-out:    cubic-bezier(.22, 1, .36, 1);   /* default entrances */
  --ease-in-out: cubic-bezier(.65, 0, .35, 1);   /* moves, theme reveal */
  --ease-spring: cubic-bezier(.34, 1.56, .64, 1);/* tiny overshoot, buttons/chips only */
  --dur-fast: 200ms; --dur-base: 400ms; --dur-slow: 700ms;
  --stagger: 60ms;
}
@media (prefers-reduced-motion: reduce) {
  :root { --dur-fast: 1ms; --dur-base: 1ms; --dur-slow: 1ms; --stagger: 0ms; }
}
```

### 6.3 Tooling

- Prefer **GSAP + ScrollTrigger** (free for all use) for scroll choreography, with **Lenis** for smooth scroll — integrated through GSAP's ticker, **disabled for reduced-motion and on touch where native momentum is better** (`syncTouch` off). If the repo already uses Motion/Framer Motion, use it for component-level transitions and keep GSAP only for scroll-linked sequences. Use plain CSS (`transition`, `@starting-style`, scroll-driven animations with a JS fallback) wherever it is enough.
- **Dynamic-import** the motion bundle (`next/dynamic` / `import()`), only after first paint/idle. Target ≤ ~45KB gzipped added JS.
- Build a small shared layer: `lib/motion.ts` (tokens, helpers, reduced-motion guard), `components/motion/Reveal`, `SplitText`, `Magnetic`, `Marquee`, `ScrollProgress`. Components stay declarative (`<Reveal delay={…}>`), so editors can reuse them.
- For text splitting use a lightweight approach (own line/word splitter or GSAP SplitText if licensed/available). **Keep the original text in the DOM for screen readers** (`aria-label` on the heading + `aria-hidden` on split spans).

### 6.4 The animation set (implement all, in this priority order)

**A. Global / foundation**
1. **Smooth scroll** (Lenis) with anchor handling for `/#process`; respects reduced-motion.
2. **Scroll progress bar**: 2px lime line at the top, `scaleX` driven by scroll (`transform-origin: left`).
3. **Navbar behaviour**: hides on scroll-down, reveals on scroll-up (`translateY`), gains a hairline border + subtle `--bg` backdrop after 24px scroll. Active link gets an animated lime underline that slides between items.
4. **Page transitions** between routes: 350ms fade + 12px rise on `<main>` (View Transitions API where available; otherwise a light Reveal). Never block navigation.
5. **Custom focus + hover system**: links use an animated underline (`scaleX` 0→1, 300ms, `--ease-out`); buttons as below.

**B. Hero (01)**
6. Headline **line-masked reveal**: each line slides up from `translateY(105%)` inside `overflow:hidden` wrapper, stagger 80ms, 900ms, `--ease-out`. Eyebrow label ("INDEPENDENT WEBSITE STUDIO") types/fades in first (mono, 0.1s per segment).
7. Supporting copy + CTAs fade-rise 24px, staggered after the headline.
8. **Primary CTA micro-interaction**: lime button with a **magnetic pull** (max ~8px, desktop pointer only), the ↗ arrow does a diagonal slide-out/slide-in on hover, and a graphite fill wipes up from the bottom (`clip-path` or scaled pseudo-element) turning text to ivory. Active state scales to 0.98.
9. One **restrained** hero accent: a slow (≥ 12s loop) horizontal marquee of mono keywords (e.g. DESIGN · ENGINEERING · PERFORMANCE · CONVERSION) in muted text at the hero bottom, pausing on hover and under reduced-motion. No floating objects.

**C. Positioning (02)**
10. **Word-by-word scroll highlight**: paragraph words go from `--text-muted` to `--text` as the section scrolls (scrubbed). The three keywords **Clarity / Credibility / Conversion** each get a **lime highlighter-marker sweep** (`scaleX` 0→1 behind the word, `transform-origin: left`), triggered in sequence. In dark mode the marker becomes a lime underline/text colour for contrast.

**D. Selected work (03, inverse)**
11. Project cards **clip-path reveal** (`inset(100% 0 0 0)` → `inset(0)`) with the image inside scaling `1.15 → 1` for depth, 1000ms.
12. Hover: image scales to 1.04, a mono "View project ↗" label slides in, card border brightens. **A subtle cursor-follow "VIEW" lime chip** on desktop pointer devices only.
13. Optional gentle **parallax** on the images (±24px, scrubbed, transform only). Off for reduced-motion/touch.

**E. Services (04)**
14. Two service blocks **stagger in**; on hover, the card lifts 4px, its border turns `--text`, and the tagline words ("Launch. Validate. Convert.") highlight one by one. Numbers/labels in IBM Plex Mono.

**F. Differentiation (05)**
15. Three statements reveal with a drawn **hairline that animates in (`scaleX`)** above each; small **count-up** on any numeric proof point (use `requestAnimationFrame`, tabular-nums, no layout shift). Do not invent new numbers.

**G. Process (06, inverse)**
16. **Scroll-linked progress rail**: a vertical line draws from step 01 to 04 as the user scrolls; each step's number lights up lime when reached and its text rises into place. On mobile the rail collapses to a simple stacked reveal (no pinning).
17. Optional desktop **pin + horizontal handoff** only if it can be done with zero jank and a non-pinned fallback; otherwise skip.

**H. FAQ (07)**
18. Accordion with smooth open/close (animate via `grid-template-rows: 0fr → 1fr` or measured height with `transform`-safe technique), **plus icon rotating 45°**, 300ms. Correct `aria-expanded`/`aria-controls`; keyboard accessible. Only one open at a time is optional.

**I. Final CTA + footer (08, inverse)**
19. Oversized "Let's build something better." **splits into words that rise on scroll-into-view**; the lime button gets the same magnetic + wipe interaction and a subtle one-time **pulse ring** (opacity/scale, 2 cycles then stops) to draw attention.
20. Footer links: animated underline; footer email copies to clipboard with a "Copied ✓" micro-toast.

**J. Contact page (`/contact`)**
21. Intent and budget **chips**: selection animates with a lime fill sweep + checkmark draw (`stroke-dashoffset`), spring-eased scale 0.96→1.
22. Inputs: floating mono labels, 2px animated focus underline (`scaleX`), inline validation with a gentle 6px shake on error (not under reduced-motion).
23. Submit button states: idle → loading (spinner is a rotating arc, `transform` only) → success (checkmark draw) → route to `/thank-you`, which gets a small lime confetti-free "tick draws itself" moment. No confetti.

**K. Details that sell the premium feel**
24. **Image/asset loading**: blur-free fade-in (`opacity` 0→1) once decoded; skeleton uses a 1.4s soft shimmer limited to `opacity`/`transform`.
25. A **subtle film-grain/noise overlay is NOT allowed** (performance + AI-aesthetic risk). No glow, no blobs.
26. 404/empty states reuse the Reveal system.

---

## 7. ACCESSIBILITY & QUALITY GATES

- Contrast verified for every text/background pair in both themes (report the numbers).
- No content hidden from assistive tech by split-text; `aria-live` not abused.
- All interactive elements keyboard reachable with visible focus; skip-to-content link retained.
- `prefers-reduced-motion`, `prefers-color-scheme` and `forced-colors` (Windows high contrast) all handled gracefully.
- **Performance budget (mobile, throttled):** Lighthouse Performance ≥ 90, **LCP ≤ 2.5s**, **CLS ≤ 0.02**, **INP ≤ 200ms**, no long main-thread tasks caused by animation setup, no more than 60 FPS-bound work off the compositor. Animations must not delay LCP — the hero headline must be paintable immediately and animate from a state that does not hide it from the LCP candidate for more than a frame or two (prefer animating from `translateY` with `opacity` ≥ 0.001 or reveal after hydration only if the SSR HTML is already visible).
- Test: Chrome, Safari (iOS + macOS), Firefox, at 360px, 768px, 1280px, 1440px, 1920px.
- Visual regression check of every route in both themes: `/`, `/work`, `/work/[slug]`, `/services`, `/services/*`, `/studio`, `/contact`, `/thank-you`, `/privacy`.

---

## 8. IMPLEMENTATION ORDER

1. Audit report (step 0).
2. Tokens + Tailwind/CSS wiring + fonts.
3. Replace all hard-coded colours with tokens (light theme must look correct first).
4. Add dark tokens and fix every dark-mode defect (images, borders, SVGs, forms, code blocks, selection, scrollbars).
5. Theme engine + toggle + switch animation.
6. Motion foundation (`lib/motion`, reduced-motion guard, Lenis, progress bar, navbar).
7. Section animations in the order A → K above.
8. QA pass, performance pass, accessibility pass.
9. Final report.

---

## 9. DELIVERABLES / FINAL REPORT FORMAT

When finished, output:

1. **Summary** (≤ 10 lines) of what changed.
2. **Files changed/added** list.
3. **Contrast table** (pair, ratio, pass/fail) for light and dark.
4. **Lighthouse numbers** before vs after (mobile).
5. **Dependencies added** with gzipped size and why.
6. **Anything you intentionally skipped** and why.
7. **How to tweak**: where tokens live, how to change an easing/duration, how to disable the motion layer with one flag (`NEXT_PUBLIC_MOTION=off` or equivalent).

Reminder: **theme + motion only. Content, routes, layout and logic stay exactly as they are.**
