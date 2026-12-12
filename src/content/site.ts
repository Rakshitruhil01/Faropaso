export interface NavLink {
  label: string;
  href: string;
}

export const site = {
  brand: {
    name: "Faropaso",
    /** Plain text wordmark until owner supplies final artwork. See README. */
    logoSrc: null as string | null,
    story: "faro (lighthouse) + paso (step)",
  },
  /** TODO(owner): Set confirmed domain (or NEXT_PUBLIC_SITE_URL env) once faropaso.com ownership is confirmed. */
  domain: "",
  contacts: {
    /** TODO(owner): Set approved public fallback email and flip emailApproved: true when ready. */
    email: "",
    /** TODO(owner): Set discovery call booking URL (e.g. Cal.com/Calendly https:// link) to show booking CTAs. */
    bookingUrl: "",
    social: [] as NavLink[],
    emailApproved: false,
  },
  cta: {
    label: "Start a Project",
    href: "/talk",
  },
  secondaryCta: {
    label: "View Our Work",
    href: "/projects",
  },
  nav: [
    { label: "Our Work", href: "/projects" },
    { label: "Services", href: "/#capabilities" },
    { label: "Process", href: "/#method" },
    { label: "About", href: "/#studio" },
  ] as NavLink[],
  hero: {
    title: "We design & build SaaS websites.",
    support:
      "Landing pages and product websites for SaaS founders. Figma-to-code development for design agencies.",
  },
  description:
    "FAROPASO designs and builds SaaS websites: landing pages and product websites for founders, and Figma-to-code development for design agencies.",
};
