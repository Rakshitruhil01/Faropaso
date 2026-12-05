import { site, getNavRoutes } from "@/content";
import { hasVisibleWork } from "@/components/work";
import { HeaderClient } from "./HeaderClient";

/** Server wrapper: resolves which nav routes are enabled/visible, then hands plain data to the client header. */
export function Header() {
  // Routes come from src/content/nav.ts (`enabled` flag); #work only when a case is visible.
  const links = getNavRoutes({ hasWork: hasVisibleWork(), header: true }).map((r) => ({
    label: r.label,
    href: r.href,
    sectionId: r.sectionId ?? null,
  }));
  return <HeaderClient brand={site.brand.name} links={links} cta={site.cta} />;
}
