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
  { label: "Work", href: "/work-we-do", group: "explore", enabled: true, header: true, requiresWork: true },
  { label: "Services", href: "/services", group: "explore", enabled: true, header: true },
  { label: "Process", href: "/#process", group: "explore", enabled: true, header: true, sectionId: "process" },
  { label: "Start your brief", href: "/talk", group: "explore", enabled: true },
  { label: "Product Launch Landing Pages", href: "/services/saas-landing-pages", group: "services", enabled: true, task: "017" },
  { label: "SaaS Marketing Websites", href: "/services/saas-product-websites", group: "services", enabled: true, task: "017" },
  { label: "How engagements work", href: "/engagement", group: "services", enabled: true, task: "017" },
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
