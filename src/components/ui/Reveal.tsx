"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import styles from "./Reveal.module.css";

type Tag = "div" | "section" | "article" | "li" | "p" | "ul" | "ol";

interface RevealProps {
  as?: Tag;
  /** Stagger in ms (0 to 600). */
  delay?: number;
  /** "rise" (default): fade and rise. "clip": clip-path reveal with the content settling from a slight zoom. */
  variant?: "rise" | "clip";
  className?: string;
  /** Rebinds colour tokens to the dark tone (see [data-tone="inverse"] in globals.css). */
  tone?: "inverse";
  children: React.ReactNode;
}

const pendingBatch = new Set<HTMLElement>();
const watched = new Set<HTMLElement>();
let batchRaf = 0;
let sharedObserver: IntersectionObserver | null = null;

function revealEl(el: HTMLElement) {
  el.dataset.state = "shown";
  watched.delete(el);
  sharedObserver?.unobserve(el);
}

function getObserver(): IntersectionObserver | null {
  if (typeof IntersectionObserver === "undefined") return null;
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) revealEl(entry.target as HTMLElement);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
  }
  return sharedObserver;
}

function flushBatch() {
  batchRaf = 0;
  const io = getObserver();
  if (!io || pendingBatch.size === 0) {
    pendingBatch.clear();
    return;
  }
  const vh = window.innerHeight;
  const toHide: HTMLElement[] = [];
  // Read phase: measure all queued elements before writing any attributes (no layout thrashing).
  for (const el of pendingBatch) {
    if (el.isConnected && el.getBoundingClientRect().top > vh * 1.02) {
      toHide.push(el);
    }
  }
  pendingBatch.clear();
  if (toHide.length === 0) return;

  // Write phase: hide below-the-fold elements and observe them with the shared observer.
  for (const el of toHide) {
    el.dataset.state = "pending";
    watched.add(el);
    io.observe(el);
  }
}

/**
 * Gentle scroll reveal. Content is fully visible in the server HTML and without JS.
 * Uses a single shared IntersectionObserver and batches layout reads before DOM writes.
 */
export function Reveal({ as = "div", delay = 0, variant = "rise", className, tone, children }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (prefersReducedMotion()) return;

    pendingBatch.add(el);
    if (!batchRaf) batchRaf = window.requestAnimationFrame(flushBatch);

    return () => {
      pendingBatch.delete(el);
      watched.delete(el);
      sharedObserver?.unobserve(el);
      delete el.dataset.state;
    };
  }, []);

  const Component = as as "div";
  return (
    <Component
      ref={ref as React.RefObject<HTMLDivElement>}
      data-variant={variant}
      data-tone={tone}
      className={[styles.reveal, className].filter(Boolean).join(" ")}
      style={delay ? ({ "--reveal-delay": `${delay}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </Component>
  );
}
