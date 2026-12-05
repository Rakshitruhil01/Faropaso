/**
 * Social image config. PENDING OWNER APPROVAL: the generated image shows only the brand text
 * mark and the approved homepage tagline (site.hero.title). No claims, clients, metrics or
 * testimonials. The mark is the PROPOSED artwork from docs/THEME.md. Flip `approved` after the
 * owner signs off; the images are served either way, and preview stays noindex.
 */
export const ogConfig = {
  approved: false,
  size: { width: 1200, height: 630 },
  contentType: "image/png",
  alt: "Faropaso: Landing pages and launch websites",
} as const;
