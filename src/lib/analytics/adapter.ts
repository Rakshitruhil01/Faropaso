import type { AnalyticsSink } from "./index";

/**
 * Adapter hook. No provider is wired: this returns null, so nothing loads.
 * To connect a confirmed provider, return an AnalyticsSink here (dynamic-import the vendor
 * script inside this function so it is fetched only after consent). Strip query strings and
 * hashes from any recorded URL and never forward free text.
 */
export async function loadAnalyticsAdapter(): Promise<AnalyticsSink | null> {
  return null;
}
