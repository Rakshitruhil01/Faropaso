"use client";

import { useEffect, useSyncExternalStore } from "react";
import { THEME_EVENT, THEME_ORDER, applyTheme, readPref, setThemeDom, type ThemePref } from "@/lib/theme";
import styles from "./ThemeToggle.module.css";

export { THEME_STORAGE_KEY } from "@/lib/theme";

const LABELS: Record<ThemePref, string> = { system: "System", light: "Light", dark: "Dark" };

function subscribe(cb: () => void) {
  window.addEventListener(THEME_EVENT, cb);
  return () => window.removeEventListener(THEME_EVENT, cb);
}

/**
 * Three-state colour theme control (system, light, dark). The initial theme is applied before paint by the
 * inline script in layout.tsx; this button cycles and persists the choice. One fixed accessible name; the
 * current state is exposed in visually hidden text and the mono tooltip.
 */
export function ThemeToggle({ className, placement = "down" }: { className?: string; placement?: "down" | "up" }) {
  const pref = useSyncExternalStore(subscribe, readPref, () => "system" as ThemePref);

  // While in "system" mode, follow OS changes.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (readPref() === "system") setThemeDom("system");
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const next = () => THEME_ORDER[(THEME_ORDER.indexOf(pref) + 1) % THEME_ORDER.length];

  return (
    <button
      type="button"
      className={[styles.toggle, placement === "up" ? styles.up : "", className].filter(Boolean).join(" ")}
      data-pref={pref}
      aria-label="Switch colour theme"
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        applyTheme(next(), { x: r.left + r.width / 2, y: r.top + r.height / 2 });
      }}
    >
      <span className={styles.icons} aria-hidden="true">
        <svg viewBox="0 0 20 20" className={`${styles.icon} ${styles.sun}`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <circle cx="10" cy="10" r="3.5" />
          <path d="M10 2v2M10 16v2M2 10h2M16 10h2M4.3 4.3l1.4 1.4M14.3 14.3l1.4 1.4M4.3 15.7l1.4-1.4M14.3 5.7l1.4-1.4" />
        </svg>
        <svg viewBox="0 0 20 20" className={`${styles.icon} ${styles.moon}`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
          <path d="M16.5 11.5A7 7 0 0 1 8.5 3.5a7 7 0 1 0 8 8Z" />
        </svg>
        <svg viewBox="0 0 20 20" className={`${styles.icon} ${styles.system}`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
          <circle cx="10" cy="10" r="7" />
          <path d="M10 3a7 7 0 0 1 0 14Z" fill="currentColor" />
        </svg>
      </span>
      <span className="visually-hidden">Current theme: {LABELS[pref]}</span>
      <span className={styles.tip} aria-hidden="true">THEME / {LABELS[pref].toUpperCase()}</span>
    </button>
  );
}
