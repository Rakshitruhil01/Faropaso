export interface Service {
  slug: "saas-landing-page" | "saas-product-website";
  title: string;
  audience: string;
  summary: string;
  inputs: string[];
  deliverables: string[];
  estimateFactors: string[];
  exclusions: string[];
  /** Pricing stays hidden until the owner approves public scope and price. */
  priceVisibility: "hidden" | "visible";
  /** Only read when priceVisibility is "visible". USD. */
  publicPrice?: string;
  /** Preselects the enquiry form. */
  enquiryType: "agency-implementation" | "founder-launch";
  approved: boolean;
}

export const services: Service[] = [
  {
    slug: "saas-landing-page",
    title: "Product Launch Landing Pages",
    audience: "One audience, one launch or campaign, one clear conversion goal.",
    summary: "A single high-converting responsive landing page built from an approved design or a clear brief.",
    inputs: ["Approved design or brief", "Final copy", "One reviewer", "Launch date"],
    deliverables: ["Responsive landing page", "Staging build", "Working form or signup path", "Source and handover"],
    estimateFactors: ["Number of sections", "Integrations", "Content readiness"],
    exclusions: ["Authenticated dashboards", "Mobile apps", "Copywriting (quoted separately)"],
    priceVisibility: "hidden",
    enquiryType: "agency-implementation",
    approved: false,
  },
  {
    slug: "saas-product-website",
    title: "SaaS Marketing Websites",
    audience: "Teams that need a connected home, offer and supporting pages to convert visitors.",
    summary: "A connected set of landing and marketing pages built from clean, reusable templates.",
    inputs: ["Page inventory", "Design direction", "Content", "Editor or CMS needs"],
    deliverables: ["Reusable page templates", "Staging build", "Forms and integrations as scoped", "Source and handover"],
    estimateFactors: ["Extra templates", "CMS or editor needs", "Integrations", "Migration", "Custom motion"],
    exclusions: ["Web applications", "Ongoing care (quoted separately)"],
    priceVisibility: "hidden",
    enquiryType: "founder-launch",
    approved: false,
  },
];

/** UI copy for the services cards (tabs and comparison). No prices or claims here. */
export const servicesUi = {
  tabsLabel: "Service details",
  moreLabel: "What you bring and what changes the estimate",
  tabs: { inputs: "You bring", deliverables: "We ship", estimateFactors: "Changes the estimate" },
  comparison: {
    title: "Side by side",
    caption: "Comparison of the two services",
    rows: { audience: "Who it is for", shape: "What it is", inputs: "You bring", exclusions: "Not included", price: "Price" },
    colHeader: "Service",
  },
} as const;
