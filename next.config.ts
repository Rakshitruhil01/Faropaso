import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: process.env.NEXT_DIST_DIR || ".next",
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // AVIF first, WebP fallback. Remote host only for temporary stock photos in src/content/media.ts.
    formats: ["image/avif", "image/webp"],
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com", pathname: "/photo-*" }],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async redirects() {
    return [
      // Old public case URL (and the old /work route) keep working.
      { source: "/work-we-do/example-placeholder", destination: "/work-we-do/tidemark-sample-landing-page", permanent: true },
      { source: "/work/example-placeholder", destination: "/work-we-do/tidemark-sample-landing-page", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-DNS-Prefetch-Control", value: "on" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      // Production only: dev chunk names are not content-hashed, so "immutable" would pin stale code in the browser.
      ...(process.env.NODE_ENV === "production"
        ? [
            {
              source: "/_next/static/:path*",
              headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
            },
          ]
        : []),
      {
        source: "/(opengraph-image|twitter-image|manifest.webmanifest|icon|apple-icon)",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
    ];
  },
  outputFileTracingRoot: path.join(__dirname),
};

export default nextConfig;
