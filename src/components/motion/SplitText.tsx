"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import styles from "./SplitText.module.css";

type Tag = "h1" | "h2" | "h3" | "p";

interface SplitTextProps {
  text: string;
  as?: Tag;
  id?: string;
  className?: string;
  /** "load": plays once on page load (CSS only, applies when JS is available). "view": plays when scrolled into view. */
  mode?: "load" | "view";
  /** Extra delay in ms before the first word. */
  delay?: number;
}

/**
 * Word-masked rise reveal. The full text stays on the element as aria-label; the split spans are aria-hidden.
 * The server HTML is fully visible: hidden state is applied only from JS (view mode) or under [data-js] (load mode).
 */
export function SplitText({ text, as = "h2", id, className, mode = "load", delay = 0 }: SplitTextProps) {
  const ref = useRef<HTMLElement>(null);
  const words = text.split(/\s+/).filter(Boolean);

  useEffect(() => {
    const el = ref.current;
    if (!el || mode !== "view" || prefersReducedMotion() || typeof IntersectionObserver === "undefined") return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.95) return; // already in view: stay visible
    el.dataset.state = "pending";
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.dataset.state = "shown";
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      delete el.dataset.state;
    };
  }, [mode]);

  const Tag = as as "h2";
  return (
    <Tag
      ref={ref as React.RefObject<HTMLHeadingElement>}
      id={id}
      className={[styles.split, mode === "load" ? styles.load : styles.view, className].filter(Boolean).join(" ")}
      aria-label={text}
      style={delay ? ({ "--split-delay": `${delay}ms` } as React.CSSProperties) : undefined}
    >
      {words.map((w, i) => (
        <span key={`${w}-${i}`} aria-hidden="true">
          <span className={styles.word}>
            <span className={styles.inner} style={{ "--i": i } as React.CSSProperties}>{w}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
