import type { MediaItem } from "./types";

export type WorkStatus = "draft" | "approved" | "published";

export interface CaseEvidence {
  label: string;
  detail: string;
  /** Source and period for any measured claim. */
  source?: string;
}

export interface WorkCase {
  slug: string;
  status: WorkStatus;
  title: string;
  /** Buyer task this example answers. */
  buyerTask: string;
  /** Rakshit's exact contribution. */
  role: string;
  summary: string;
  /** Media keys from media.ts, or inline items. */
  assets: { desktop?: string; mobile?: string };
  links: { live?: string; staging?: string; walkthrough?: string };
  evidence: CaseEvidence[];
  /** Owner-confirmed publication rights. */
  publicationApproved: boolean;
  /** Labeled self-initiated demo with sample data. */
  selfInitiated: boolean;
  /** Case template fields (task 002). All optional; empty sections are omitted in production. */
  audience?: string;
  problem?: string;
  /** Supplied design or starting state. */
  startingState?: string;
  /** Implementation constraint. */
  constraint?: string;
  /** One decision with a captioned screen (media key from media.ts). */
  decision?: { title: string; detail: string; caption: string; media?: string };
  /** Before/after Figma-to-build comparison (media keys). Omitted in production unless both resolve. */
  compare?: { before: string; after: string };
  /**
   * Show the sample-data demo screens (src/components/demo, always labelled as sample data)
   * where this case has no real screenshot yet. Not a publication claim: it never sets
   * publicationApproved, and real approved media (media.ts) takes precedence when present.
   */
  sampleDemo?: boolean;
}

export const work: WorkCase[] = [
  {
    slug: "example-placeholder",
    status: "draft",
    title: "Tidemark: a sample landing page",
    buyerTask: "Launch a planning tool with one page: a clear promise, three features and a signup.",
    role: "Built in code by Faropaso as a sample: layout, responsive behaviour and the guided walkthrough.",
    summary:
      "A self-initiated build with invented sample data. It shows how we turn a design into a calm, responsive page with one clear action, ready to review on staging. A real client case replaces it once one is approved for publication.",
    assets: { desktop: "hero-screen", mobile: "hero-screen-mobile" },
    links: {},
    evidence: [],
    publicationApproved: false,
    selfInitiated: true,
    audience: "A small product team launching a planning tool to its first users.",
    problem: "The page has to explain the product in one screen and send visitors to a single signup action.",
    startingState: "A short brief and a one-page layout: headline, three feature cards and a how-it-works strip.",
    constraint: "It has to read well at 360px and at 200% zoom without hiding the call to action.",
    decision: {
      title: "Keep the first screen to one promise and one action",
      detail: "The secondary link stays quiet so the signup button is the obvious next step on every screen size.",
      caption: "Sample screens drawn in code. Invented data, not a client project.",
    },
    sampleDemo: true,
  },
];

/** UI copy for the work showcase. No claims: all case facts come from the case record. */
export const workCopy = {
  eyebrow: "Selected work",
  pageTitle: "One build, reviewed closely.",
  pageLead: "One example, shown the way we would review it: the task, our contribution, and the page itself.",
  stageLabel: "Review frame",
  stageDevices: "Desktop and phone",
  noteLabels: { audience: "Audience", constraint: "Constraint" },
  deviceLabel: "Device view",
  devices: { desktop: "Desktop", mobile: "Mobile" },
  compareTitle: "Figma to build",
  compareHelp: "Drag the handle, or focus it and use the arrow keys, Home and End.",
  sliderLabel: "Reveal the built page over the Figma design",
  before: "Figma design",
  after: "Built page",
  decisionLabel: "One decision",
  viewFull: "View full screen",
  close: "Close",
  buildLink: "Explore the build",
  factLabels: { task: "Buyer task", role: "Our contribution" },
} as const;

/** Unpublished work must stay out of links, routes, metadata and sitemap. */
export function getPublishedWork(isProduction: boolean): WorkCase[] {
  return work.filter((c) =>
    isProduction ? c.selfInitiated || (c.status === "published" && c.publicationApproved) : true,
  );
}

export type { MediaItem };
