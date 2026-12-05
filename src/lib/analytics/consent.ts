/**
 * Visitor consent for analytics. Stored only in this browser (localStorage), never sent anywhere.
 * Absent value = no choice yet = no tracking.
 */
export type ConsentState = "granted" | "declined" | "unset";

const KEY = "faropaso-analytics-consent";
const EVENT = "faropaso-consent-change";

export function readConsent(): ConsentState {
  if (typeof window === "undefined") return "unset";
  try {
    const v = window.localStorage.getItem(KEY);
    return v === "granted" || v === "declined" ? v : "unset";
  } catch {
    return "unset";
  }
}

export function writeConsent(next: "granted" | "declined" | "unset"): void {
  try {
    if (next === "unset") window.localStorage.removeItem(KEY);
    else window.localStorage.setItem(KEY, next);
  } catch {
    // Storage unavailable: the choice applies to this page view only.
  }
  window.dispatchEvent(new Event(EVENT));
}

export function subscribeConsent(cb: () => void): () => void {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

export function hasConsent(): boolean {
  return readConsent() === "granted";
}
