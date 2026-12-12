/**
 * Navigation and sitemap config. Single list used by Header and Footer.
 * `enabled: false` hides a route everywhere until its page exists (owner task in `task`).
 * Flip the flag in the task that lands the route; do not link to routes that do not exist.
 */
export type NavGroup = "explore" | "services" | "company" | "legal";

export interface NavRoute {
  label: string;
  href: string;
  group: NavGroup;
  enabled: boolean;
  /** Show in the header bar as well as the footer sitemap. */
  header?: boolean;
  /** Home-page section id, used for active-section highlight. */
  sectionId?: string;
  /** Hide unless an approved/visible work case exists (see hasVisibleWork). */
  requiresWork?: boolean;
  /** Task that creates the route, for reference. */
  task?: string;
}

export const navGroups: Record<NavGroup, string> = {
  explore: "Explore",
  services: "Services",
  company: "Company",
  legal: "Legal",
};

export const navRoutes: NavRoute[] = [
  // Header: the four primary links, matching the home bar (content/home.ts). Anchors point at the home page.
  { label: "Our Work", href: "/projects", group: "explore", enabled: true, header: true },
  { label: "Services", href: "/#capabilities", group: "explore", enabled: true, header: true, sectionId: "capabilities" },
  { label: "Process", href: "/#method", group: "explore", enabled: true, header: true, sectionId: "method" },
  { label: "About", href: "/#studio", group: "explore", enabled: true, header: true, sectionId: "studio" },
  // Still routable and in the sitemap, but no longer in the header.
  { label: "Sample website", href: "/work-we-do", group: "explore", enabled: true, requiresWork: true },
  { label: "Services overview", href: "/services", group: "explore", enabled: true },
  { label: "Process overview", href: "/process", group: "explore", enabled: true },
  { label: "Start a Project", href: "/talk", group: "explore", enabled: true },
  { label: "Product Launch Landing Pages", href: "/services/saas-landing-pages", group: "services", enabled: true, task: "017" },
  { label: "SaaS Marketing Websites", href: "/services/saas-product-websites", group: "services", enabled: true, task: "017" },
  { label: "Scope & Timeline", href: "/engagement", group: "services", enabled: true, task: "017" },
  { label: "About", href: "/about", group: "company", enabled: true, task: "017" },
  { label: "FAQ", href: "/faq", group: "company", enabled: true, task: "017" },
  { label: "Privacy", href: "/privacy", group: "legal", enabled: true, task: "017" },
  { label: "Terms", href: "/terms", group: "legal", enabled: true, task: "017" },
];

/** Enabled routes, optionally filtered by group/header, honouring the work-visibility flag. */
export function getNavRoutes(opts: { hasWork: boolean; group?: NavGroup; header?: boolean }): NavRoute[] {
  return navRoutes.filter(
    (r) =>
      r.enabled &&
      (!r.requiresWork || opts.hasWork) &&
      (opts.group === undefined || r.group === opts.group) &&
      (opts.header === undefined || Boolean(r.header) === opts.header),
  );
}
