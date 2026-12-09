"use client";

import { useEffect } from "react";

/**
 * Navigation behaviour that CSS cannot do:
 *  1. Current section: marks the link whose section is under the 40% line of the viewport with aria-current,
 *     and clears it between sections (hero, testimonials, FAQ... have no link, so nothing is lit there).
 *  2. Hide on scroll down, show on scroll up: sets data-hidden on #navigation. Always visible near the top.
 *     Skipped entirely for reduced motion, so the bar simply stays put.
 * One passive scroll listener, throttled to a frame, reading five rects. Renders nothing.
 */
export function OndaNavFx() {
  useEffect(() => {
    const nav = document.getElementById("navigation");
    if (!nav) return;

    const pairs = [...nav.querySelectorAll<HTMLAnchorElement>('.nav__links a[href^="#"]')]
      .map((link) => ({ link, section: document.getElementById(link.hash.slice(1)) }))
      .filter((p): p is { link: HTMLAnchorElement; section: HTMLElement } => p.section !== null);

    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let lastY = scrollY;
    let active: HTMLAnchorElement | null = null;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = scrollY;

      const line = innerHeight * 0.4;
      let next: HTMLAnchorElement | null = null;
      for (const { link, section } of pairs) {
        const r = section.getBoundingClientRect();
        if (r.top <= line && r.bottom > line) next = link;
      }
      if (next !== active) {
        active?.removeAttribute("aria-current");
        next?.setAttribute("aria-current", "location");
        active = next;
      }

      const dy = y - lastY;
      lastY = y;
      if (reduce.matches || y < 80) nav.dataset.hidden = "false";
      else if (dy > 6) nav.dataset.hidden = "true";
      else if (dy < -6) nav.dataset.hidden = "false";
    };

    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    return () => {
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
      cancelAnimationFrame(frame);
      active?.removeAttribute("aria-current");
      delete nav.dataset.hidden;
    };
  }, []);

  return null;
}
