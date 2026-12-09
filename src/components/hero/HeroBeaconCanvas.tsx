"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import styles from "./Hero.module.css";

/**
 * Persistent WebGL hero scene ("The Beacon Step", src/content/hero-scene.js).
 * Client only: it loads inside useEffect, rests on the `anchor` element, is scrubbed by GSAP ScrollTrigger
 * while the hero scrolls away, pauses when the hero is off screen, and is fully disposed on unmount.
 */
export default function HeroBeaconCanvas({ anchor }: { anchor: HTMLElement }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [host, setHost] = useState<HTMLElement | null>(null);

  // The canvas lives in its own node that is the first child of <body>, so page content paints above it.
  useEffect(() => {
    const el = document.createElement("div");
    document.body.prepend(el);
    setHost(el);
    return () => {
      setHost(null);
      el.remove();
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!host || !canvas) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    (async () => {
      const [{ initHeroScene }, { default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("@/content/hero-scene.js"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);
      const hero = initHeroScene(canvas, { anchor });
      hero.intro();

      const section = anchor.closest("section");
      const triggers: ScrollTrigger[] = [];
      let io: IntersectionObserver | undefined;

      if (section) {
        // As the hero scrolls away the light drifts aside and settles into the staircase (morph 1).
        triggers.push(
          ScrollTrigger.create({
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
            onUpdate: (self) => {
              hero.S.hero = self.progress;
              hero.S.morphIn = self.progress;
              hero.S.morph = self.progress;
            },
          }),
        );
        // Nothing to draw once the opaque sections below cover the canvas.
        io = new IntersectionObserver(([e]) => hero.setActive(e.isIntersecting), { rootMargin: "10% 0px" });
        io.observe(section);
      }

      cleanup = () => {
        io?.disconnect();
        triggers.forEach((tr) => tr.kill());
        hero.destroy();
      };
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [anchor, host]);

  if (!host) return null;
  return createPortal(
    <canvas ref={canvasRef} id="hero-gl" className={styles.beaconCanvas} aria-hidden="true" />,
    host,
  );
}
