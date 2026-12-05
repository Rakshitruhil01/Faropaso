"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { asSlug, track } from "@/lib/analytics";

/** Fires work_viewed once when the wrapped block is at least 40% visible. No-op while analytics is disabled. */
export function WorkViewed({ slug, children, id, className, labelledBy, tone }: {
  tone?: "base" | "inverse";
  slug: string;
  children: ReactNode;
  id?: string;
  className?: string;
  labelledBy?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const s = asSlug(slug);
    const el = ref.current;
    if (!s || !el) return;
    if (typeof IntersectionObserver === "undefined") {
      track("work_viewed", { case: s });
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          track("work_viewed", { case: s });
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [slug]);
  return (
    <section ref={ref} id={id} className={className} data-tone={tone} aria-labelledby={labelledBy}>
      {children}
    </section>
  );
}

/** Fires work_viewed once on mount (case page). */
export function CaseViewed({ slug }: { slug: string }) {
  useEffect(() => {
    const s = asSlug(slug);
    if (s) track("work_viewed", { case: s });
  }, [slug]);
  return null;
}

/** External live or staging link that fires live_demo_opened on click. */
export function DemoLink({ slug, href, children, className }: {
  slug: string;
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      className={className}
      href={href}
      rel="noopener noreferrer"
      target="_blank"
      onClick={() => {
        const s = asSlug(slug);
        if (s) track("live_demo_opened", { case: s });
      }}
    >
      {children}
    </a>
  );
}
