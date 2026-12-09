/** Hero-only copy. Headline, support and CTAs live in site.ts. */
export const heroContent = {
  eyebrow: "Landing page & web build studio",
  /** Timing, build standards and revision scope are kept apart: they are different kinds of statement, not matching stats. */
  standards: {
    eyebrow: "How a build is delivered",
    timing: { label: "Timing", value: "5 days", text: "Typical landing page build after inputs arrive" },
    build: {
      label: "Build standards",
      items: [
        "Custom responsive code, no bloated templates",
        "WCAG AA keyboard, contrast and focus accessibility built in",
      ],
    },
    revisions: { label: "Revisions", text: "One consolidated staging review, straight to handover." },
  },
  /** Media keys read from media.ts. When publishable, real screenshots replace the code-drawn demo. */
  media: { desktop: "hero-screen", mobile: "hero-screen-mobile" },
  visualLabel: "Example of a project screen on desktop and mobile",
};
