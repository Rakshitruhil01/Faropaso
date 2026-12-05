/** Hero-only copy. Headline, support and CTAs live in site.ts. */
export const heroContent = {
  eyebrow: "Landing page & web build studio",
  /** Two prominent audience cards. Deep links preselect the enquiry type. */
  audienceCards: [
    {
      id: "figma",
      title: "Have a Figma file?",
      text: "Send the approved design. We build it as a fast, responsive landing page.",
      cta: "Send your design",
      href: "/?type=agency-implementation#brief",
    },
    {
      id: "launch",
      title: "Planning a launch?",
      text: "Tell us what you are launching. We shape the page and build it.",
      cta: "Tell us about your launch",
      href: "/?type=founder-launch#brief",
    },
  ],
  audienceLabel: "Where are you starting from?",
  /** Delivery standards and studio benchmarks shown below the hero. */
  standards: {
    eyebrow: "Built for real launches",
    metrics: [
      { value: "5 days", label: "Typical landing page build after inputs arrive" },
      { value: "100%", label: "Custom responsive code, zero bloated templates" },
      { value: "WCAG AA", label: "Keyboard, contrast and focus accessibility built in" },
      { value: "1 round", label: "Consolidated staging review straight to handover" },
    ],
    ticker: [
      "Conversion-focused landing pages",
      "Figma to responsive code",
      "Fast first-screen load",
      "Clean editable handover",
      "Mobile & desktop staging preview",
      "Accessible semantic markup",
    ],
  },
  /** Photo strip under the hero. Media keys from stockMedia in media.ts (temporary stock). */
  studio: {
    label: "How a build comes together",
    items: [
      { media: "studioDesign", step: "01", title: "Your design or brief", text: "An approved Figma file, or a clear outline of what you are launching." },
      { media: "studioBuild", step: "02", title: "A responsive build", text: "Clean, editable code on a staging link you can open on any device." },
      { media: "studioReview", step: "03", title: "Review and handover", text: "One consolidated round of feedback, then launch and a clean handoff." },
    ],
  },
  /** Media keys read from media.ts. When publishable, real screenshots replace the code-drawn demo. */
  media: { desktop: "hero-screen", mobile: "hero-screen-mobile" },
  visualLabel: "Example of a project screen on desktop and mobile",
};
