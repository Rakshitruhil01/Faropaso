import type { MetadataRoute } from "next";
import { getSiteOrigin, isProduction } from "@/lib/seo";

/** Disallow everything unless NEXT_PUBLIC_DEPLOY_ENV=production. */
export default function robots(): MetadataRoute.Robots {
  if (!isProduction) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  const origin = getSiteOrigin();
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: origin ? new URL("/sitemap.xml", origin).toString() : undefined,
  };
}
