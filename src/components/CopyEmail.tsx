"use client";

import { useEffect, useRef, useState } from "react";

/** Email link plus a copy action with a "Copied" micro-toast (polite live region). Link works without JS. */
export function CopyEmail({ email, className, toastClassName }: { email: string; className?: string; toastClassName?: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable: the mailto link still works */
    }
  };

  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
      <a className={className} href={`mailto:${email}`}>{email}</a>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy ${email}`}
        style={{ minHeight: "2.75rem", padding: "0 0.5rem", background: "none", border: 0, color: "inherit", font: "inherit", fontSize: "0.875rem", textDecoration: "underline", cursor: "pointer" }}
      >
        Copy
      </button>
      <span className={toastClassName} role="status" aria-live="polite">{copied ? "Copied ✓" : ""}</span>
    </span>
  );
}
