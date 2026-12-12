import type { NavLink } from "./site";

/**
 * Footer content, shared by every page of the site (components/footer/SiteFooter.tsx).
 * Links are absolute so they work from any page. Contact details live in contact.ts.
 */
export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Explore",
    links: [
      { label: "Our Work", href: "/projects" },
      { label: "Services", href: "/#capabilities" },
      { label: "Process", href: "/#method" },
      { label: "Start a Project", href: "/talk" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Landing pages", href: "/services/saas-landing-pages" },
      { label: "Marketing websites", href: "/services/saas-product-websites" },
      { label: "Scope & Timeline", href: "/engagement" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Questions and answers", href: "/faq" },
    ],
  },
];

export const footerLegal: NavLink[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];
