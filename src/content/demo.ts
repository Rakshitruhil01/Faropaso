/**
 * Original sample-data demo screens. Everything here is invented for demonstration:
 * no real clients, logos, metrics, prices or testimonials. Real screenshots replace
 * these through the `hero-screen` / `hero-screen-mobile` entries in media.ts.
 */
export interface DemoSection {
  id: string;
  heading: string;
  items: { title: string; text: string }[];
}

export interface DemoSite {
  id: "saas" | "product";
  /** Tab label. */
  label: string;
  /** Invented sample brand shown in the mock. */
  brand: string;
  nav: string[];
  /** Small label above the headline. */
  eyebrow: string;
  headline: string;
  sub: string;
  cta: string;
  secondaryCta: string;
  /** Live checklist drawn next to the headline; items tick on one after another. */
  widget: { title: string; rows: { label: string; state: string }[] };
  sections: DemoSection[];
  /** Final sign-up moment: a field fills in, the button is pressed, a confirmation appears. */
  signup: { heading: string; text: string; fieldLabel: string; email: string; button: string; success: string };
  /** Step captions for the walkthrough: hero, each section, then sign-up. */
  steps: { title: string; text: string }[];
}

export const demoContent = {
  label: "Sample data, self-initiated demo",
  note: "Drawn in code by Faropaso. Not a client project.",
  frameTitles: { saas: "launch-page.example", product: "multi-page.example" },
  /** Accessible descriptions of the drawn screens. */
  alt: {
    saas: "Sample landing page walking through a headline, a live task checklist, three feature cards, a three-step explanation and a sign-up form on desktop, tablet and phone. Invented sample data.",
    product: "Sample launch website walking through a headline, a setup checklist, a product overview, a getting-started guide and a sign-up form on desktop, tablet and phone. Invented sample data.",
  },
  tabsLabel: "Sample screen",
  viewsLabel: "Preview size",
  walkthrough: {
    group: "Sample screen walkthrough",
    play: "Play",
    pause: "Pause",
    resume: "Walkthrough is paused. Play to continue.",
    auto: "Plays automatically. Pause any time.",
    goTo: (n: number) => `Show step ${n}`,
    status: (n: number, total: number) => `Step ${n} of ${total}`,
  },
  devices: { desktop: "Desktop", tablet: "Tablet", phone: "Phone" },
  sites: [
    {
      id: "saas",
      label: "Landing page",
      brand: "Tidemark",
      nav: ["Product", "How it works", "Help"],
      eyebrow: "Weekly planning",
      headline: "Plan the week in one calm view",
      sub: "A sample planning tool, used here to show layout, spacing and hierarchy on every screen size.",
      cta: "Start free",
      secondaryCta: "See how it works",
      widget: {
        title: "This week",
        rows: [
          { label: "Draft launch brief", state: "Done" },
          { label: "Review pricing page", state: "In review" },
          { label: "Send invite batch", state: "Scheduled" },
        ],
      },
      sections: [
        {
          id: "features",
          heading: "What it does",
          items: [
            { title: "Shared boards", text: "Keep tasks and notes together in one place." },
            { title: "Clear timelines", text: "See what is due next without digging." },
            { title: "Quiet reminders", text: "Gentle nudges that respect focus time." },
          ],
        },
        {
          id: "steps",
          heading: "How it works",
          items: [
            { title: "Add your work", text: "Import a list or start fresh." },
            { title: "Arrange the week", text: "Drag items into the days you choose." },
            { title: "Review on Friday", text: "A short summary closes the loop." },
          ],
        },
      ],
      signup: {
        heading: "Start your first week",
        text: "No card needed. Your first board is ready in a minute.",
        fieldLabel: "Work email",
        email: "alex@sample.co",
        button: "Create board",
        success: "Board created. Check your inbox.",
      },
      steps: [
        { title: "Headline and action", text: "One clear promise, one primary action and a live checklist, visible at once." },
        { title: "Feature cards", text: "Three short cards with consistent spacing and hierarchy." },
        { title: "How it works", text: "A simple three-step explanation that answers the next question." },
        { title: "Sign-up", text: "A short form with clear feedback, so the visitor knows it worked." },
      ],
    },
    {
      id: "product",
      label: "Launch website",
      brand: "Northline",
      nav: ["Overview", "How it works", "FAQ"],
      eyebrow: "Product launch",
      headline: "See the offer before you sign up",
      sub: "A sample launch website, used here to show a clear story, real screens and one sign-up path.",
      cta: "Start a trial",
      secondaryCta: "See the product",
      widget: {
        title: "Setup checklist",
        rows: [
          { label: "Create a workspace", state: "Done" },
          { label: "Invite the team", state: "Done" },
          { label: "Publish the docs", state: "Next" },
        ],
      },
      sections: [
        {
          id: "product",
          heading: "The product",
          items: [
            { title: "One workspace", text: "Home, product and docs share the same layout." },
            { title: "Real screens", text: "The interface is shown, not described in a collage." },
            { title: "One next step", text: "Trial, demo or sign-up. Not all three." },
          ],
        },
        {
          id: "start",
          heading: "Getting started",
          items: [
            { title: "Create a workspace", text: "A short sign-up, then the product itself." },
            { title: "Invite the team", text: "Roles are explained in plain language." },
            { title: "Read the docs", text: "Setup lives one click from the product page." },
          ],
        },
      ],
      signup: {
        heading: "Try it with your team",
        text: "Free for 14 days. Cancel with one click.",
        fieldLabel: "Work email",
        email: "sam@sample.co",
        button: "Start trial",
        success: "Trial started. Welcome aboard.",
      },
      steps: [
        { title: "Product headline", text: "Name, short line, one action and a setup checklist above the fold." },
        { title: "The product", text: "What the software does, in a tidy grid." },
        { title: "Getting started", text: "The path from the page into the product." },
        { title: "Sign-up", text: "One field, one button and a clear confirmation." },
      ],
    },
  ] satisfies DemoSite[],
};
