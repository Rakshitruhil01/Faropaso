/** Section-level copy for Services. Per-service copy lives in src/content/services.ts. */
export const servicesCopy = {
  id: "services",
  title: "Two ways we build landing pages.",
  intro:
    "Whether you need one focused campaign page or a connected multi-page launch website, we scope every build after reviewing your pages, content and launch plan.",
  labels: {
    audience: "Who it is for",
    inputs: "What you supply",
    deliverables: "What ships",
    estimateFactors: "What changes the estimate",
    exclusions: "Not included",
  },
  cta: "Start a brief for this",
  /**
   * Brief deep links. The enquiry form (task 005) reads `?type=` from the query string
   * and the target is the #brief anchor: /?type=<enquiryType>#brief
   */
  briefLinks: {
    figma: {
      label: "Have a Figma file?",
      hint: "Agency implementation",
      type: "agency-implementation",
    },
    launch: {
      label: "Planning a launch?",
      hint: "Launch brief",
      type: "founder-launch",
    },
  },
  noDesignNote:
    "No finished design yet? Send the brief anyway and we will start with discovery.",
} as const;

export function briefHref(type: string): string {
  return `/?type=${encodeURIComponent(type)}#brief`;
}
