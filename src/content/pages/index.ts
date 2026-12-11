import { footerContact } from "../footer";

/**
 * Copy for the extra pages (task 017). Everything here is drawn from Faropaso-Cursor-Brief.md.
 * No prices, clients, testimonials, metrics or legal entities. Edit text here, not in JSX.
 */

export const servicePages = {
  "saas-landing-pages": {
    serviceSlug: "saas-landing-page",
    path: "/services/saas-landing-pages",
    title: "Product Launch Landing Pages",
    description:
      "A responsive landing page for one audience, one launch or campaign and one main action, built from an approved design or a clear brief.",
    lead: "One audience, one launch or campaign, one main action. Built from an approved Figma design or a clear brief.",
    fitTitle: "Who it suits",
    fit: [
      "Founders launching an offer who need a page that explains it clearly and drives one action.",
      "Design teams with an approved Figma file that needs a fast, reliable build partner.",
    ],
    scopeTitle: "A typical first engagement",
    scope:
      "One responsive page with up to six agreed sections, one form to one existing destination, one agreed analytics event with access, one consolidated round of revisions, deployment to a supported host and a handover recording. Scope is confirmed in writing after reviewing your design.",
  },
  "saas-product-websites": {
    serviceSlug: "saas-product-website",
    path: "/services/saas-product-websites",
    title: "SaaS Marketing Websites",
    description:
      "A connected multi-page launch website: home, offer and supporting pages built from reusable templates and scoped after review.",
    lead: "A connected home, offer and supporting pages that explain what you do and convert visitors, built from reusable templates.",
    fitTitle: "Who it suits",
    fit: [
      "Teams that need more than one page to explain their offer and convert visitors.",
      "Teams that want clean templates their own people can reuse for new pages.",
    ],
    scopeTitle: "How it is scoped",
    scope:
      "A multi-page website is scoped after reviewing the page inventory, reusable templates, content readiness, CMS or editor needs, forms, integrations, migration and launch ownership. Extra pages, copy or design discovery, custom motion, a CMS and ongoing care are quoted separately.",
  },
} as const;

export type ServicePageKey = keyof typeof servicePages;

export const serviceUi = {
  inputs: "What you supply",
  deliverables: "What ships",
  estimateFactors: "What changes the estimate",
  exclusions: "Not included",
  pricing: "We do not publish prices. After you send a brief we review the scope and reply with the next step.",
  noDesign: "No finished design yet? Send the brief anyway and we will start with discovery.",
  cta: "Get this built",
  other: "See the other service",
};

export const processPage = {
  title: "How a project runs",
  description:
    "Five stages from inputs to handover: review inputs and agree acceptance criteria, share a staging build, collect one round of feedback, test and deploy, then hand over source and access.",
  lead: "First we review your inputs and agree acceptance criteria. Then you see a responsive staging build. One consolidated round of feedback leads to deployment and handover.",
};

export const aboutPage = {
  title: "Senior-led landing page engineering",
  description: "Faropaso is a focused web build studio turning approved designs and launch briefs into fast, responsive landing pages.",
  lead: "Direct accountability from brief to handover. Every project is scoped, engineered and shipped directly without agency handoff layers.",
  roles: {
    title: "How responsibilities are structured",
    items: [
      { label: "Technical review & scope", value: "Every brief and Figma file is reviewed for feasibility before scope and timeline are confirmed." },
      { label: "Engineering & delivery", value: "The engineering team builds, tests across devices and delivers the production handover." },
      { label: "Discovery & client comms", value: "Your delivery lead manages introductions, discovery calls and schedule follow-through." },
    ],
  },
  name: {
    title: "The name",
    body: "Faropaso joins the Spanish faro (lighthouse) and paso (step): guidance from website idea or design to launch.",
  },
  focus: {
    title: "What we focus on",
    body: "Focused landing pages and connected multi-page launch websites. We do not build dashboards, MVPs, mobile apps or automations.",
  },
};

export const faqPage = {
  title: "Frequently asked questions",
  description: "Short answers about what Faropaso builds, what to prepare, timing, estimates, feedback and handover.",
};

export const engagementPage = {
  title: "How engagements work",
  description:
    "What you supply, who reviews, the single consolidated revision round and what you receive at handover when you work with Faropaso.",
  lead: "Everything a producer or founder needs to know before writing: what we ask for, how feedback works and what you get at the end.",
  supplied: {
    title: "What you supply",
    intro: "The smoothest projects start with these in hand. A rough brief is also fine: enquiries without a finished design start with discovery.",
    items: [
      "An approved Figma design, or a clear brief",
      "Final copy",
      "One named reviewer on your side",
      "A launch date",
      "Access to the host, form destination and analytics, where they apply",
    ],
  },
  included: {
    title: "What a first engagement covers",
    items: [
      "One responsive page with up to six agreed sections",
      "One form to one existing destination",
      "One agreed analytics event, with access",
      "One consolidated round of revisions",
      "Deployment to a supported host",
      "A handover recording",
    ],
  },
  flow: {
    title: "How it runs",
    steps: [
      { title: "Brief and scope", body: "You send a written brief. We review the scope and reply with the next step. A call is not required." },
      { title: "Reviewer and acceptance criteria", body: "You name one reviewer. We agree in writing what done looks like before building." },
      { title: "Staging", body: "You review a responsive staging build on phone and desktop." },
      { title: "One consolidated revision", body: "Your reviewer sends a single consolidated round of changes. Written staging approval moves the project on." },
      { title: "Deploy and handover", body: "We test the form and the agreed analytics event, deploy, then hand over the source, access and a recording." },
    ],
  },
  timing: {
    title: "Timing",
    body: "Typically about five working days after all inputs arrive, plus about two business days for your review. We confirm the timing after reviewing your design. This is an estimate, not a guarantee.",
  },
  extra: {
    title: "Quoted separately",
    body: "Extra pages, copy or design discovery, custom motion, a CMS and ongoing care are quoted separately, as is anything outside the agreed scope.",
  },
  agencies: {
    title: "For design agencies",
    body: "Agency partners need staging, predictable feedback, editable source and a clean handoff, and we plan around those. Attribution and white-label arrangements are confirmed per agreement.",
  },
  pricing: "We do not publish prices on this site. After you send your brief we review the scope and reply with the next step.",
};

export const legalCommon = {
  updated: "Last updated 11 December 2026.",
  contact: `Questions about this page: write to ${footerContact.email}.`,
};

export interface LegalSection {
  heading: string;
  body: string[];
}

export const privacyPage = {
  title: "Privacy",
  description: "How Faropaso collects, uses and protects the details you send us, in plain words.",
  lead: "A short, plain explanation of what happens to the details you share with us, and the choices you have.",
  sections: [
    {
      heading: "What we collect",
      body: [
        "When you send us a brief we receive your name, your email and a short description of your project. You may also add a company, a website or Figma link, a project type, a launch date and a summary of what you need.",
        "We do not ask for passwords, payment details or private information about other people. Please do not put them in the form.",
      ],
    },
    {
      heading: "Why we use it",
      body: [
        "We use your details to read your brief, work out the scope and reply with the next step. If we start a project together, we also use them to run it and to stay in touch about it.",
        "We do not sell your details, and we do not use them for anything else without asking you first.",
      ],
    },
    {
      heading: "Who can see it",
      body: [
        "Your brief goes to the people at Faropaso who handle new projects. The services that carry the form to us, such as our email and hosting providers, can process it on our behalf so that it reaches us.",
        "We only share your details with others if the law requires it, or if you ask us to.",
      ],
    },
    {
      heading: "Cookies and analytics",
      body: [
        "We only measure how the site is used if you say yes in the analytics notice, and you can change your mind at any time. Saying no does not change what you can do on the site.",
        "What you write in the form is never sent to analytics and is never put in a page address.",
      ],
    },
    {
      heading: "How we protect it",
      body: [
        "The site uses a secure connection, and the form has checks that help keep out automated spam. Only the people who need your details to reply to you can see them.",
        "No website can promise perfect security, but we take sensible care and keep access small.",
      ],
    },
    {
      heading: "How long we keep it",
      body: [
        "If we do not work together, we keep your brief only as long as we need it to reply and follow up, and then we delete it. If we do work together, we keep the project records for as long as we need them to support the work and meet our legal duties.",
      ],
    },
    {
      heading: "Your choices",
      body: [
        "You can ask us what we hold about you, ask us to correct it, or ask us to delete it. You can also ask us to stop contacting you. Write to us and tell us what you need, and we will reply as soon as we can.",
      ],
    },
    {
      heading: "Changes to this page",
      body: ["If we change how we handle your details, we will update this page and the date below."],
    },
  ] as LegalSection[],
};

export const termsPage = {
  title: "Terms",
  description: "The terms for using the Faropaso site and for starting a project with us, in plain words.",
  lead: "A short, plain explanation of how this site and a project with us work.",
  sections: [
    {
      heading: "This site",
      body: [
        "The information on this site describes our services in general terms. It is not an offer or a quote. Any project is agreed in writing after we review what you need.",
        "Examples and sample projects shown here are for illustration. They are not client work unless we say so.",
      ],
    },
    {
      heading: "Starting a project",
      body: [
        "After you send a brief we review it and reply with the next step. Scope, price, timing, what you will receive and how it is approved are agreed in writing before any work starts.",
        "Timings on this site are typical estimates, not guarantees.",
      ],
    },
    {
      heading: "What you provide",
      body: [
        "You are responsible for the designs, words, images and access you give us, and for having the right to use them. If something arrives late, the schedule moves with it.",
      ],
    },
    {
      heading: "Feedback and changes",
      body: [
        "A project includes one combined round of changes from one named person on your side, unless we agree something different in writing. Further changes, and anything outside the agreed scope, are quoted separately.",
      ],
    },
    {
      heading: "Handover and ownership",
      body: [
        "When the project is finished and paid for, we hand over the files, the access and a short recording that shows how everything works. Ownership, credit and white-label use are set out in the written agreement for each project.",
      ],
    },
    {
      heading: "Payment",
      body: [
        "How much you pay, and when, is set out in your written agreement. Work outside the agreed scope is quoted before it starts.",
      ],
    },
    {
      heading: "Our responsibility",
      body: [
        "We take care with every project and fix problems that come from our work. We cannot be responsible for problems caused by material or access you supply, by third-party services, or by changes made after handover. Any limit on our liability is set out in your written agreement.",
      ],
    },
    {
      heading: "Governing law",
      body: [
        "Your written agreement names the law that applies and where any dispute would be heard. If it does not, the law of the place where Faropaso is registered applies.",
      ],
    },
    {
      heading: "Changes to these terms",
      body: ["We may update these terms from time to time. The date below shows the latest version. A signed project agreement is not changed by an update to this page."],
    },
  ] as LegalSection[],
};
export const errorPages = {
  notFound: {
    title: "Page not found",
    body: "That page does not exist or has moved. You can go back home or start a brief.",
  },
  error: {
    title: "Something went wrong",
    body: "The page failed to load. Try again, or go back home.",
    retry: "Try again",
  },
  home: "Back to home",
  brief: "Start your brief",
};

export const pageCta = {
  title: "Send your design or tell us what you’re launching.",
  body: "We’ll review the scope and reply with the next step.",
  /** The same promise as three steps, so it reads at a glance. */
  steps: [
    { title: "You send", text: "A design file or a short brief" },
    { title: "We review", text: "Scope, pages and what you have" },
    { title: "We reply", text: "With the next step" },
  ],
};
