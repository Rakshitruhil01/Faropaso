import type { Metadata } from "next";
import { canonicalFor, robotsMeta } from "./index";
import { ogConfig } from "./og-config";

/** Page metadata: canonical only in production with a confirmed domain; preview is noindex. Social images come from the root opengraph-image route. */
export function pageMetadata(path: string, title: string, description: string, opts?: { noindex?: boolean }): Metadata {
  const canonical = canonicalFor(path);
  return {
    title,
    description,
    alternates: canonical ? { canonical } : undefined,
    robots: opts?.noindex ? { index: false, follow: false } : robotsMeta,
    openGraph: {
      type: "website",
      title,
      description,
      url: canonical,
      images: [{ url: "/opengraph-image", width: ogConfig.size.width, height: ogConfig.size.height, alt: ogConfig.alt }],
    },
  };
}
