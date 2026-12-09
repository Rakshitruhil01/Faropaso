"use client";

import { useEffect } from "react";

/**
 * Pointer parallax for the hero sphere. It only writes two CSS variables on #hero (--px, --py, each -1..1,
 * eased); the CSS decides what moves. Does nothing for touch, coarse pointers or reduced motion, and stops
 * its frame loop when the pointer is still or the hero is off screen.
 */
export function OndaHeroFx() {
  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return;
    if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let targetX = 0, targetY = 0, x = 0, y = 0, frame = 0, visible = true;

    const tick = () => {
      x += (targetX - x) * 0.08;
      y += (targetY - y) * 0.08;
      hero.style.setProperty("--px", x.toFixed(3));
      hero.style.setProperty("--py", y.toFixed(3));
      frame = Math.abs(targetX - x) + Math.abs(targetY - y) > 0.002 ? requestAnimationFrame(tick) : 0;
    };
    const start = () => { if (!frame && visible) frame = requestAnimationFrame(tick); };

    const onMove = (event: PointerEvent) => {
      if (!visible) return;
      targetX = (event.clientX / innerWidth) * 2 - 1;
      targetY = (event.clientY / innerHeight) * 2 - 1;
      start();
    };
    const onLeave = () => { targetX = 0; targetY = 0; start(); };

    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) {
        // Off screen: park the sphere at rest right away; no frames needed for something nobody can see.
        targetX = targetY = x = y = 0;
        hero.style.setProperty("--px", "0");
        hero.style.setProperty("--py", "0");
      }
    });
    watch.observe(hero);

    addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      watch.disconnect();
      removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
      hero.style.removeProperty("--px");
      hero.style.removeProperty("--py");
    };
  }, []);

  return null;
}
