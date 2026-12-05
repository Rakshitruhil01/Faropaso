"use client";

import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";
import { analyticsConfig } from "@/content/analytics";
import { consentCopy } from "@/content/consent";
import { loadAnalyticsAdapter } from "@/lib/analytics/adapter";
import { setAnalyticsSink } from "@/lib/analytics";
import { readConsent, subscribeConsent, writeConsent } from "@/lib/analytics/consent";
import styles from "./Consent.module.css";

const providerConfigured = analyticsConfig.enabled && analyticsConfig.provider !== "none";

/**
 * Consent notice and analytics gate. Renders nothing (and loads nothing) unless a provider is
 * configured. Not a modal: it does not move or trap focus. Accept and Decline are equal buttons.
 */
export function ConsentNotice() {
  const state = useSyncExternalStore(subscribeConsent, readConsent, () => "unset" as const);
  const mounted = useSyncExternalStore(subscribeNever, () => true, () => false);

  useEffect(() => {
    if (!providerConfigured) return;
    if (state !== "granted") {
      setAnalyticsSink(null);
      return;
    }
    let cancelled = false;
    loadAnalyticsAdapter()
      .then((sink) => {
        if (!cancelled) setAnalyticsSink(sink);
      })
      .catch(() => setAnalyticsSink(null));
    return () => {
      cancelled = true;
    };
  }, [state]);

  const open = providerConfigured && mounted && state === "unset";

  useEffect(() => {
    // Keep keyboard-focused page content clear of the notice while it is open.
    const root = document.documentElement;
    if (open) root.style.scrollPaddingBottom = "14rem";
    return () => {
      root.style.removeProperty("scroll-padding-bottom");
    };
  }, [open]);

  if (!open) return null;
  return (
    <section className={styles.notice} role="region" aria-labelledby="consent-title">
      <h2 id="consent-title" className={styles.title}>{consentCopy.title}</h2>
      <p className={styles.body}>
        {consentCopy.body}{" "}
        <Link className="text-link" href={consentCopy.privacyHref}>{consentCopy.privacyLabel}</Link>.
      </p>
      <div className={styles.actions}>
        <button type="button" className={styles.btn} onClick={() => writeConsent("granted")}>{consentCopy.accept}</button>
        <button type="button" className={styles.btn} onClick={() => writeConsent("declined")}>{consentCopy.decline}</button>
      </div>
    </section>
  );
}

function subscribeNever() {
  return () => {};
}
