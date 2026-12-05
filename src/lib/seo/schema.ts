import type { Service } from "@/content/services";
import type { WorkCase } from "@/content/work";
import { site } from "@/content/site";
import { getSiteOrigin } from "./index";

/**
 * Organization: name and description only (plus url once the domain is confirmed).
 * No logo, sameAs, address, phone or email until they are real and approved.
 */
export function organizationJsonLd() {
  const origin = getSiteOrigin();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.brand.name,
    description: site.description,
    ...(origin ? { url: origin.toString() } : {}),
  };
}

/** Service: uses the page copy only. No price, rating, area or offer. */
export function serviceJsonLd(service: Pick<Service, "title" | "summary">, description: string, path: string) {
  const origin = getSiteOrigin();
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description,
    provider: { "@type": "Organization", name: site.brand.name },
    ...(origin ? { url: new URL(path, origin).toString() } : {}),
  };
}

/** BreadcrumbList for nested routes. Includes absolute item URLs once site origin is confirmed. */
export function breadcrumbJsonLd(items: ReadonlyArray<{ name: string; path: string }>) {
  const origin = getSiteOrigin();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      ...(origin ? { item: new URL(item.path, origin).toString() } : {}),
    })),
  };
}

/** CreativeWork for case study pages. Uses verified case fields only. */
export function creativeWorkJsonLd(c: Pick<WorkCase, "title" | "summary" | "role">, path: string) {
  const origin = getSiteOrigin();
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: c.title,
    description: c.summary,
    creator: { "@type": "Organization", name: site.brand.name },
    ...(origin ? { url: new URL(path, origin).toString() } : {}),
  };
}
