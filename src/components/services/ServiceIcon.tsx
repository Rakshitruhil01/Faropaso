import type { Service } from "@/content/services";

/** Original decorative icons (currentColor). The service title carries the meaning. */
export function ServiceIcon({ slug }: { slug: Service["slug"] }) {
  const common = { width: 40, height: 40, viewBox: "0 0 40 40", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, focusable: false } as const;
  if (slug === "saas-landing-page") {
    // one page, one action
    return (
      <svg {...common}>
        <rect x="8" y="5" width="24" height="30" rx="3" />
        <path d="M13 12h14M13 18h9" />
        <rect x="13" y="25" width="10" height="5" rx="2.5" />
      </svg>
    );
  }
  // connected pages
  return (
    <svg {...common}>
      <rect x="14" y="4" width="12" height="9" rx="2" />
      <rect x="3" y="27" width="12" height="9" rx="2" />
      <rect x="25" y="27" width="12" height="9" rx="2" />
      <path d="M20 13v6M9 27v-8h22v8" />
    </svg>
  );
}
