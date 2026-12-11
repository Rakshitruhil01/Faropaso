import type { MetadataRoute } from "next";
import { navRoutes, work } from "@/content";
import { projects } from "@/content/projects";
import { getSiteOrigin, isProduction } from "@/lib/seo";

/**
 * Homepage plus published, approved cases only. Empty in preview and while
 * the domain is unconfirmed (absolute URLs cannot be built without it).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteOrigin();
  if (!origin || !isProduction) return [];

  const cases = work.filter((c) => c.status === "published" && c.publicationApproved);
  // Enabled routes only; home-page anchors (/#x) collapse into "/" and are de-duplicated.
  const paths = new Set<string>(["/"]);
  const hasWork = cases.length > 0;
  for (const r of navRoutes) {
    if (r.enabled && (!r.requiresWork || hasWork)) paths.add(r.href.split("#")[0] || "/");
  }
  for (const c of cases) paths.add(`/work-we-do/${c.slug}`);
  paths.add("/projects");
  for (const p of projects) paths.add(`/projects/${p.slug}`);
  return [...paths].map((p) => ({ url: new URL(p, origin).toString() }));
}
