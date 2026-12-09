import { site } from "./site";

/**
 * Copy for the home page (Onda design, src/components/onda). Edit text here, not in JSX.
 * Rules from Faropaso-Cursor-Brief.md apply: no invented clients, testimonials or metrics, no prices,
 * no contact details until approved. FAQ, enquiry labels and the sample case come from their own modules.
 */
export interface Link { label: string; href: string }

/** The brief lives on its own page; every "start" call to action on the home page goes straight there. */
const TALK = site.cta.href;

export const homeContent = {
  nav: [
    { label: "Work", href: "#work" },
    { label: "Services", href: "#capabilities" },
    { label: "Process", href: "#method" },
    { label: "Team", href: "#studio" },
    { label: "Engagement", href: "#journal" },
  ] as Link[],
  navCta: { label: site.cta.label, href: TALK } as Link,
  menuFoot: "Landing page and web build studio",

  hero: {
    word: "Hello",
    lead: `We’re ${site.brand.name}, a landing page and web build studio. ${site.hero.support}`,
    link: site.secondaryCta as Link,
    /** Visually hidden, read after "Hello" so the h1 says what the studio does (search engines, screen readers). */
    seo: `${site.brand.name}: landing pages that launch fast and convert`,
    cue: "Scroll",
  },

  statement: {
    lines: ["Landing pages that", "launch fast and\u00a0convert"] as [string, string],
    lead: "We build two things: focused SaaS landing pages and connected product marketing websites. One audience, one launch, one main action. A typical landing page ships in about five working days after your inputs arrive. Dashboards, MVPs and mobile apps are not what we do.",
    index: [
      { label: "See it in action", href: "#work" },
      { label: "What we build", href: "#capabilities" },
      { label: "How a project runs", href: "#method" },
      { label: "The team", href: "#studio" },
      { label: "How engagements work", href: "#journal" },
      { label: site.cta.label, href: TALK },
    ] as Link[],
  },

  work: {
    title: "Selected work",
    lead: "One sample build, reviewed the way we would review yours: the task, our contribution and the page itself. Real client work joins it once publication is approved.",
    cards: [
      { tag: "Sample build", name: "Tidemark", line: "A planning-tool landing page with one promise, three features and one signup. Invented sample data, not a client project." },
      { tag: "Next slot", name: "Your launch page", line: "One audience, one launch, one main action, built from an approved design or a clear brief." },
      { tag: "Next slot", name: "Your marketing website", line: "A connected home, product and supporting pages on reusable templates." },
      { tag: "Next slot", name: "Your Figma file, built", line: "Approved designs become responsive pages with a staging link and editable source." },
      { tag: "Next slot", name: "Your campaign page", line: "A page built for the ad or invite that brought the visitor, ending in one action." },
    ],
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
    cta: { label: "Start your brief", href: TALK } as Link,
  },

  engagement: {
    title: "How engagements work",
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
      button: { label: "Get in touch", href: TALK } as Link,
      /** The small email box in the footer: it opens /talk with the address already filled in. */
      quick: { label: "Start with your email", placeholder: "you@company.com", button: "Continue", hint: "We open the brief with it filled in." },
    },
  },

  footer: {
    explore: [
      { label: "Work", href: "#work" },
      { label: "Services", href: "#capabilities" },
      { label: "Process", href: "#method" },
      { label: "Team", href: "#studio" },
      { label: "How engagements work", href: "#journal" },
      { label: "FAQ", href: "#faq" },
    ] as Link[],
    pages: [
      { label: "Services in detail", href: "/services" },
      { label: "How engagements work", href: "/engagement" },
      { label: "About", href: "/about" },
      { label: "FAQ", href: "/faq" },
    ] as Link[],
    legal: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ] as Link[],
    ctaTitle: "Send your design or tell us what you’re launching",
    ctaNote: "We’ll review the scope and reply with the next step.",
    line: "Landing pages that launch fast and convert",
  },
};
