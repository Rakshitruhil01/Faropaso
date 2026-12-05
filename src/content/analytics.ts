/**
 * Analytics configuration. No provider is chosen or invented here.
 *
 * A provider is "configured" only when NEXT_PUBLIC_ANALYTICS_PROVIDER=custom is set at
 * build time AND an adapter is registered in src/lib/analytics/adapter.ts. Tracking
 * additionally requires the visitor's consent (src/lib/analytics/consent.ts).
 * Confirm the provider and privacy position (US, UK, Canada, UAE) with the owner first.
 */
export type AnalyticsProvider = "none" | "custom";

const provider: AnalyticsProvider = process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER === "custom" ? "custom" : "none";

export const analyticsConfig: {
  enabled: boolean;
  provider: AnalyticsProvider;
} = {
  enabled: provider !== "none",
  provider,
};
