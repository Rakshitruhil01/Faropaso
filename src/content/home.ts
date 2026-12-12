import { site } from "./site";

/**
 * Copy for the home page (Onda design, src/components/onda). Edit text here, not in JSX.
 * Rules from Faropaso-Cursor-Brief.md apply: no invented clients, testimonials or metrics, no prices,
 * no contact details until approved. FAQ, enquiry labels and the sample case come from their own modules.
 */
export interface Link { label: string; href: string }

/** A Selected work card. With `project`, name, category, services and href come from content/projects.ts. */
export interface WorkCard {
  project: string | null;
  tag: string;
  name?: string;
  category?: string;
  challenge: string;
  role: string;
  services?: string[];
  href?: string;
  cta: string;
}

/** The brief lives on its own page; every "start" call to action on the home page goes straight there. */
const TALK = site.cta.href;

export const homeContent = {
  /**
   * The four primary links, in order. Home-page anchors are written as "#id"; every other page points them back
   * at the home page (see home-href.ts). "Engagement" is not here: it is reached as "Scope & Timeline" from the
   * footer and from the page index in the statement section.
   */
  nav: [
    { label: "Our Work", href: "/projects" },
    { label: "Services", href: "#capabilities" },
    { label: "Process", href: "#method" },
    { label: "About", href: "#studio" },
  ] as Link[],
  navCta: { label: site.cta.label, href: TALK } as Link,
  menuFoot: "SaaS websites, designed and built",

  hero: {
    eyebrow: `Hello, we’re ${site.brand.name.toUpperCase()}.`,
    /** One h1, set on two lines. */
    lines: ["We design & build", "SaaS websites"] as [string, string],
    lead: site.hero.support,
    link: site.secondaryCta as Link,
    cue: "Scroll",
    artLabel: "A violet beacon of light seen through a lens",
  },

  statement: {
    lines: ["Landing pages that", "launch fast and\u00a0convert"] as [string, string],
    lead: "We build two things: focused SaaS landing pages and connected product marketing websites. One audience, one launch, one main action. A typical landing page ships in about five working days after your inputs arrive. Dashboards, MVPs and mobile apps are not what we do.",
    index: [
      { label: "Selected work", href: "#work" },
      { label: "What we build", href: "#capabilities" },
      { label: "How a project runs", href: "#method" },
      { label: "The team", href: "#studio" },
      { label: "Scope & Timeline", href: "#journal" },
      { label: site.cta.label, href: TALK },
    ] as Link[],
  },

  work: {
    title: "Selected work",
    lead: "Concept projects we designed and built ourselves, with the challenge and our part in each. Real client work joins them once the client approves its publication.",
    all: { label: "View All Projects", href: "/projects" } as Link,
    /**
     * Each card is one project the site can link to. `project` is a slug from content/projects.ts (name, industry,
     * services and photo come from there); Tidemark has its own sample route. Every card is an original concept,
     * labelled as one: none of them is client work.
     */
    cards: [
      {
        project: null,
        tag: "Independent Concept",
        name: "Tidemark",
        category: "Planning tool",
        challenge: "Explain a planning tool and earn one signup in a single page.",
        role: "Designed and built by FAROPASO as a sample, with invented data.",
        services: ["Landing page", "Responsive build"],
        href: "/work-we-do/tidemark-sample-landing-page#preview",
        cta: "View Sample Website",
      },
      {
        project: "northwind-pay",
        tag: "Concept Project",
        challenge: "Make a payments product easy to understand in one scroll.",
        role: "Concept brand, website design and development.",
        cta: "Explore Case Study",
      },
      {
        project: "lumen-health",
        tag: "Concept Project",
        challenge: "Give a medicine reminder app a calm, readable look.",
        role: "Concept brand, website design and development.",
        cta: "Explore Case Study",
      },
      {
        project: "brightloop-analytics",
        tag: "Concept Project",
        challenge: "Turn a pile of pages into one clear company website.",
        role: "Concept brand, website redesign and development.",
        cta: "Explore Case Study",
      },
      {
        project: "parcelly-logistics",
        tag: "Concept Project",
        challenge: "Build a parcel tracking brand exactly as designed.",
        role: "Concept brand, website design and development.",
        cta: "Explore Case Study",
      },
    ] as WorkCard[],
  },

  bring: {
    title: "What you bring",
    lead: "The smoothest projects start with these in hand. A rough brief is fine too: enquiries without a finished design start with discovery.",
    items: [
      { tag: "You bring", name: "A design or brief", line: "An approved Figma design, or a clear written brief." },
      { tag: "You bring", name: "Final copy", line: "The words for the page, ready to publish." },
      { tag: "You bring", name: "One reviewer", line: "One named person on your side who sends consolidated feedback." },
      { tag: "You bring", name: "A launch date", line: "So we can plan the build and your review around it." },
      { tag: "You bring", name: "Access", line: "To the host, the form destination and analytics, where they apply." },
      { tag: "You get", name: "A clean handover", line: "Source, access and a handover recording." },
    ],
  },

  services: {
    title: "What we build",
    lead: "Two core services, with the extra pages and support around them. Prices are not listed here: send a brief and we will scope it.",
    items: [
      { title: "Product launch and campaign landing pages", line: "One page that explains the product, shows it in use, matches the ad or invite that brought the visitor, and ends in one action.", tags: ["Product story", "Product in use", "Waitlist signup", "One action"] },
      { title: "SaaS marketing websites", line: "A connected public site, built on reusable templates: Home, Product, Use Cases, Pricing, Comparison and Demo pages, as scoped.", tags: ["Home and Product", "Use cases", "Pricing and comparison", "Demo page"] },
      { title: "Website redesign and development", line: "We review your pages, keep what works, reorganise the content and rebuild the agreed pages to tell your current story.", tags: ["Page review", "Fresh structure", "Rebuilt pages", "Agreed scope"] },
      { title: "Figma-to-code development", line: "For design and branding agencies: approved designs become responsive pages, with a staging link to review and editable source.", tags: ["Pixel-true pages", "Mobile included", "Staging link", "Editable source"] },
      { title: "Resource hubs and ongoing support", line: "A library page and reusable story template your marketers can run, plus an agreed amount of page builds and updates after launch.", tags: ["Library page", "Story template", "Easy editing", "Page updates"] },
    ],
  },

  method: {
    title: "How a project runs",
    lead: "Four stages from inputs to handover. A typical build takes about five working days after all inputs arrive, plus about two business days for your review. That is an estimate, not a guarantee.",
    steps: [
      { title: "Inputs", text: "We review your approved design or brief, final copy and launch date, then agree in writing what done looks like." },
      { title: "Staging", text: "You review a working, responsive build on staging, on phone and desktop, with one named reviewer on your side." },
      { title: "Feedback", text: "Your reviewer sends one consolidated round of changes. Written staging approval moves the project on." },
      { title: "Handover", text: "We test the form and the agreed analytics event, deploy, then hand over the source, access and a recording." },
    ],
  },

  studio: {
    title: "The team",
    lead: "A senior team behind every page. Each project is covered end to end by strategy, design, engineering and quality, with one point of contact from brief to handover. No middle layers, no junior handoffs.",
    rolesTitle: "What each discipline owns",
    roles: [
      { name: "Strategy and delivery", owns: "Scope, schedule, launch" },
      { name: "Design and conversion", owns: "Structure, layouts, CTAs" },
      { name: "Front-end engineering", owns: "Figma to code, forms" },
      { name: "Quality and accessibility", owns: "Devices, handover" },
    ],
    cta: { label: site.cta.label, href: TALK } as Link,
  },

  engagement: {
    title: "Scope & Timeline",
    stories: [
      { kind: "Scope", note: "A typical first engagement", title: "One page, six sections, one clear destination", text: "One responsive page with up to six agreed sections, one form to one existing destination, one agreed analytics event, one consolidated round of revisions, deployment and a handover recording." },
      { kind: "Timing", note: "Typical, not guaranteed", title: "About five working days, plus your review", text: "Typically about five working days after all inputs arrive, plus about two business days for your review. We confirm the timing after reviewing your design." },
      { kind: "Estimate", note: "Quoted separately", title: "What changes the estimate", text: "Extra pages, copy or design discovery, custom motion, a CMS and ongoing care are quoted separately, as is anything outside the agreed scope. We do not publish prices." },
      { kind: "Agencies", note: "White-label welcome", title: "For design and branding agencies", text: "Agency partners need staging, predictable feedback, editable source and a clean handoff, and we plan around those. Attribution and white-label arrangements are confirmed per agreement." },
    ],
  },

  testimonials: {
    title: "In their words",
    lead: "Short notes from teams we have built for, published with their written approval.",
    previewNote: "Layout preview: invented names and quotes, stock portraits. Hidden in production until real quotes are approved",
  },

  stats: { title: "Faropaso in numbers" },

  faq: { title: "Questions buyers ask first" },

  contact: {
    /** The closing call to action above the footer. The brief itself lives on its own page (/talk). */
    closing: {
      title: "Ready to discuss your project with us?",
      text: "Let’s talk about how we can design, build, and grow a product that puts you in the top 1%",
      button: { label: site.cta.label, href: TALK } as Link,
    },
  },
};
