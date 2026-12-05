/**
 * Typed analytics event stubs. DISABLED BY DEFAULT.
 *
 * Behaviour: track() is a no-op (no script, no cookie, no network request)
 * while `analyticsConfig.enabled` is false or `provider` is "none".
 *
 * Events (the only four): work_viewed, live_demo_opened, brief_started,
 * enquiry_accepted. Payloads are enumerated/branded identifiers only, never
 * free text. Never pass names, emails, enquiry text or URL query strings.
 * CTA clicks are not leads; the only conversion is enquiry_accepted, which
 * is fired only after the server acknowledged the enquiry.
 *
 * Wire a provider: return an `AnalyticsSink` from loadAnalyticsAdapter() in
 * ./adapter.ts and build with NEXT_PUBLIC_ANALYTICS_PROVIDER=custom. The consent
 * component (src/components/consent) registers the sink only after the visitor
 * accepts, and clears it on decline. Nothing loads or sends before that.
 * Do not load a vendor script before consent rules are confirmed. If the
 * provider sets cookies or identifies visitors, add a consent mechanism
 * first; prefer a cookieless, no-IP-retention setup. Strip the query string
 * and hash from any page URL the provider records.
 */
import { analyticsConfig } from "@/content/analytics";
import { hasConsent } from "./consent";

declare const slugBrand: unique symbol;
/** A validated lowercase slug (case or service). Create with asSlug(). */
export type Slug = string & { readonly [slugBrand]: true };

const SLUG_RE = /^[a-z0-9][a-z0-9-]{0,59}$/;
/** Returns a branded slug, or null when the value is not slug-shaped. */
export function asSlug(value: string): Slug | null {
  return SLUG_RE.test(value) ? (value as Slug) : null;
}

export type ServiceInterest = "agency-implementation" | "founder-launch" | "unspecified";

export interface AnalyticsEvents {
  work_viewed: { case: Slug };
  live_demo_opened: { case: Slug };
  brief_started: { service: ServiceInterest };
  enquiry_accepted: { service: ServiceInterest };
}
export type AnalyticsEventName = keyof AnalyticsEvents;

export interface AnalyticsSink {
  send<E extends AnalyticsEventName>(name: E, payload: AnalyticsEvents[E]): void;
}

let sink: AnalyticsSink | null = null;

export function setAnalyticsSink(next: AnalyticsSink | null): void {
  sink = next;
}

export function isAnalyticsActive(): boolean {
  // All of: provider configured via env, adapter registered, visitor consented.
  return analyticsConfig.enabled && analyticsConfig.provider !== "none" && sink !== null && hasConsent();
}

export function track<E extends AnalyticsEventName>(name: E, payload: AnalyticsEvents[E]): void {
  if (!isAnalyticsActive()) return;
  try {
    sink?.send(name, payload);
  } catch {
    // Analytics must never break the page.
  }
}

