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
    label: "Start your launch",
    href: "/talk",
  },
  secondaryCta: {
    label: "See it in action",
    href: "/work-we-do/tidemark-sample-landing-page#preview",
  },
  nav: [
    { label: "Work", href: "/work-we-do" },
    { label: "Services", href: "/services" },
  ] as NavLink[],
  hero: {
    title: "Landing pages that launch fast and convert.",
    support:
      "We help founders launch their product site and design teams turn approved Figma files into responsive websites.",
  },
  footer: {
    note: "Send your design or tell us what you’re launching. We’ll review the scope and reply with the next step.",
  },
  description:
    "Faropaso designs and builds high-converting landing pages and launch websites, from an approved Figma file or a launch brief.",
};
