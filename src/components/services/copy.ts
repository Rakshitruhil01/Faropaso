/** Section-level copy for Services. Per-service copy lives in src/content/services.ts. */
export const servicesCopy = {
  id: "services",
  title: "Eight ways we help you launch.",
  intro: "Pick the page or site you need. We scope every build after reviewing your content and launch plan.",
  labels: {
    audience: "Who it is for",
    inputs: "What you supply",
    deliverables: "What ships",
    estimateFactors: "What changes the estimate",
    exclusions: "Not included",
  },
  cta: "Request a build",
  /**
   * Brief deep links. The enquiry form (task 005) reads `?type=` from the query string
   * and the target is the talk page: /talk?type=<enquiryType>
   */
  briefLinks: {
    figma: {
      label: "Share your design",
      hint: "Agency implementation",
      type: "agency-implementation",
    },
    launch: {
      label: "Plan your launch",
      hint: "Launch brief",
      type: "founder-launch",
    },
  },
  noDesignNote:
    "No finished design yet? Send the brief anyway and we will start with discovery.",
} as const;

export function briefHref(type: string): string {
  return `/talk?type=${encodeURIComponent(type)}`;
}
