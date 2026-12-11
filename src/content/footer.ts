import type { NavLink } from "./site";

/**
 * Footer content, shared by every page of the site (components/footer/SiteFooter.tsx).
 * Links are absolute so they work from any page.
 */

/** TODO(owner): replace the placeholder address, phone number and email with the real ones. */
export const footerContact = {
  email: "hello.faropaso@gmail.com",
  phone: { label: "+1 (415) 555-0142", href: "tel:+14155550142" },
  address: ["548 Market Street, Suite 21000", "San Francisco, CA 94104, United States"],
};

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Explore",
    links: [
      { label: "Projects", href: "/projects" },
      { label: "Our work", href: "/#work" },
      { label: "Our process", href: "/#method" },
      { label: "Start your brief", href: "/talk" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Landing pages", href: "/services/saas-landing-pages" },
      { label: "Marketing websites", href: "/services/saas-product-websites" },
      { label: "How we work together", href: "/engagement" },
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
