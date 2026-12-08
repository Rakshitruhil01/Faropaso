"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { ProcessStep } from "@/content/team";
import styles from "./Process.module.css";

/** Step art in /public/process (Inputs, Staging, Feedback, Deploy, Handover) with its glow colour. */
const ART = [
  { src: "/process/step-1.webp", glow: "#ccff65", alt: "A stack of project documents and a brief folder being gathered together" },
  { src: "/process/step-2.webp", glow: "#5ce1ff", alt: "A floating browser window with a phone beside it, showing the first responsive build" },
  { src: "/process/step-3.webp", glow: "#ff7a66", alt: "A speech bubble with a checklist, representing one round of consolidated feedback" },
  { src: "/process/step-4.webp", glow: "#a78bfa", alt: "A rocket lifting off, representing the site going live" },
  { src: "/process/step-5.webp", glow: "#ffb84d", alt: "A key beside a sealed parcel, representing handover of source and access" },
];

/** TODO(owner): replace placeholder deliverables with approved copy. Order matches processCopy.steps. */
const DELIVERABLES = [
  "Written acceptance criteria",
  "Responsive staging link",
  "One consolidated change list",
  "Tested, live site",
  "Source, access, handover video",
];

const stepActions: Record<string, string> = {
  Inputs: "See inputs",
  Staging: "View staging",
  Feedback: "Review feedback",
  Deploy: "Explore launch",
  Handover: "See handover",
};

const DESKTOP = "(min-width: 64em) and (prefers-reduced-motion: no-preference)";
const STACK_ANIM = "(max-width: 63.99em) and (prefers-reduced-motion: no-preference)";

interface Props {
  eyebrow: string;
  title: string;
  steps: ProcessStep[];
}

const pad = (n: number) => String(n).padStart(2, "0");
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/**
 * Scroll-scrubbed process scene. Markup is a plain ordered list (the no-JS / reduced-motion /
 * mobile fallback). On desktop, CSS (gated by data-scene="on") turns it into a sticky stage inside a
 * tall wrapper: normal scrolling, no pin spacers, no scroll hijack. GSAP and three load lazily.
 */
export function ProcessScene({ eyebrow, title, steps }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const n = steps.length;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const desktop = window.matchMedia(DESKTOP);
    const stack = window.matchMedia(STACK_ANIM);
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    let loaded = false;
    let io: IntersectionObserver | undefined;

    const teardown = () => {
      cleanup?.();
      cleanup = undefined;
      io?.disconnect();
      loaded = false;
      el.removeAttribute("data-scene");
      el.removeAttribute("data-stack");
      el.querySelectorAll<HTMLElement>("[data-panel]").forEach((p) => {
        p.style.zIndex = "";
        p.removeAttribute("data-in");
      });
      el.querySelectorAll<HTMLElement>("[data-copy],[data-figure]").forEach((x) => {
        x.style.opacity = "";
        x.style.visibility = "";
        x.style.transform = "";
        x.style.pointerEvents = "";
        x.removeAttribute("inert");
      });
    };

    const setupStack = () => {
      el.setAttribute("data-stack", "anim");
      const items = el.querySelectorAll<HTMLElement>("[data-panel]");
      const seen = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) {
              (e.target as HTMLElement).setAttribute("data-in", "true");
              seen.unobserve(e.target);
            }
          }),
        { rootMargin: "0px 0px -10% 0px" },
      );
      items.forEach((i) => seen.observe(i));
      cleanup = () => seen.disconnect();
    };

    const setupScene = () => {
      el.setAttribute("data-scene", "on");
      io = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting || loaded) return;
          loaded = true;
          io?.disconnect();
          void run();
        },
        { rootMargin: "800px 0px" },
      );
      io.observe(el);
    };

    const run = async () => {
      try {
        const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
        if (cancelled || !el.isConnected || !desktop.matches) return;
        gsap.registerPlugin(ScrollTrigger);

        const panels = Array.from(el.querySelectorAll<HTMLElement>("[data-panel]"));
        const rail = Array.from(el.querySelectorAll<HTMLElement>("[data-rail]"));
        const bar = el.querySelector<HTMLElement>("[data-bar]");
        const count = el.querySelector<HTMLElement>("[data-count]");
        const state = { step: 0 };
        let last = -1;

        const render = () => {
          const f = state.step;
          panels.forEach((p, i) => {
            const d = f - i; // >0: already passed
            const ad = Math.abs(d);
            // Text: fully gone by |d| = 0.42, so outgoing and incoming never show together (gap ~0.16 of a step).
            const w = clamp((0.42 - ad) / 0.12);
            const copy = p.querySelector<HTMLElement>("[data-copy]");
            if (copy) {
              copy.style.opacity = w.toFixed(3);
              copy.style.visibility = w > 0 ? "visible" : "hidden";
              copy.style.transform = `translate3d(0, ${(-d * 60).toFixed(1)}px, 0)`;
              copy.toggleAttribute("inert", w < 0.5);
            }
            // Image: outgoing reaches 0 just as the incoming one passes ~40%; active one layered on top.
            const io = d >= 0 ? clamp(1 - d / 0.4) : clamp((1 + d - 0.2) / 0.5);
            const fig = p.querySelector<HTMLElement>("[data-figure]");
            if (fig) {
              fig.style.opacity = io.toFixed(3);
              fig.style.visibility = io > 0 ? "visible" : "hidden";
              fig.style.transform = `translate3d(0, ${(-d * 30).toFixed(1)}px, 0) scale(${(0.92 + 0.08 * io).toFixed(3)})`;
              fig.style.pointerEvents = io > 0.6 ? "auto" : "none";
            }
            p.style.zIndex = ad < 0.5 ? "2" : "1";
          });
          rail.forEach((r, i) => {
            const d = f - i;
            r.style.opacity = String(d > 0.5 ? 0.35 : d > -0.5 ? 1 : 0.55);
          });
          if (bar) bar.style.transform = `scaleX(${n > 1 ? f / (n - 1) : 1})`;
          const idx = Math.round(f);
          if (idx !== last) {
            last = idx;
            if (count) count.textContent = `${pad(idx + 1)} / ${pad(n)}`;
            rail.forEach((r, i) => r.toggleAttribute("data-active", i === idx));
          }
        };
        render();

        const trigger = ScrollTrigger.create({
          trigger: el,
          start: "top top+=72",
          end: "bottom bottom",
          onUpdate: (self) => {
            gsap.to(state, {
              step: self.progress * (n - 1),
              duration: 0.45,
              ease: "power2.out",
              overwrite: true,
              onUpdate: render,
            });
          },
        });

        const onRail = (e: Event) => {
          const i = Number((e.currentTarget as HTMLElement).dataset.rail);
          const top = el.getBoundingClientRect().top + window.scrollY;
          const range = el.offsetHeight - window.innerHeight + 72;
          window.scrollTo({ top: top - 72 + (range * i) / Math.max(1, n - 1), behavior: "smooth" });
        };
        rail.forEach((r) => r.addEventListener("click", onRail));

        cleanup = () => {
          trigger.kill();
          gsap.killTweensOf(state);
          rail.forEach((r) => r.removeEventListener("click", onRail));
        };
      } catch {
        // Library failed to load: fall back to the stacked list.
        if (!cancelled) teardown();
      }
    };

    // Hover tilt: fine pointers only, never with reduced motion. CSS vars drive transform, glow parallax and shine.
    const hoverFine = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const tiltCleanups: Array<() => void> = [];
    const setupTilt = () => {
      tiltCleanups.splice(0).forEach((c) => c());
      if (!hoverFine.matches) return;
      el.querySelectorAll<HTMLElement>("[data-figure]").forEach((fig) => {
        const move = (e: PointerEvent) => {
          const r = fig.getBoundingClientRect();
          const x = clamp((e.clientX - r.left) / r.width, 0, 1) - 0.5;
          const y = clamp((e.clientY - r.top) / r.height, 0, 1) - 0.5;
          fig.dataset.hover = "true";
          fig.style.setProperty("--ry", `${(x * 16).toFixed(2)}deg`);
          fig.style.setProperty("--rx", `${(-y * 16).toFixed(2)}deg`);
          fig.style.setProperty("--tx", (x * 2).toFixed(3));
          fig.style.setProperty("--ty", (y * 2).toFixed(3));
          fig.style.setProperty("--mx", `${((x + 0.5) * 100).toFixed(1)}%`);
          fig.style.setProperty("--my", `${((y + 0.5) * 100).toFixed(1)}%`);
        };
        const leave = () => {
          delete fig.dataset.hover;
          ["--rx", "--ry", "--tx", "--ty"].forEach((k) => fig.style.setProperty(k, "0"));
        };
        fig.addEventListener("pointermove", move, { passive: true });
        fig.addEventListener("pointerleave", leave);
        tiltCleanups.push(() => {
          fig.removeEventListener("pointermove", move);
          fig.removeEventListener("pointerleave", leave);
        });
      });
    };
    setupTilt();
    hoverFine.addEventListener("change", setupTilt);

    const apply = () => {
      teardown();
      if (desktop.matches) setupScene();
      else if (stack.matches) setupStack();
    };
    apply();
    desktop.addEventListener("change", apply);
    stack.addEventListener("change", apply);

    return () => {
      cancelled = true;
      hoverFine.removeEventListener("change", setupTilt);
      tiltCleanups.splice(0).forEach((c) => c());
      desktop.removeEventListener("change", apply);
      stack.removeEventListener("change", apply);
      teardown();
    };
  }, [n]);

  return (
    <div ref={root} className={styles.scene} style={{ "--n": n } as React.CSSProperties}>
      <div className={styles.stage}>
        <header className={styles.head}>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h2 id="process-title" className={styles.sceneTitle}>{title}</h2>
        </header>

        <ol className={styles.panels}>
          {steps.map((step, i) => (
            <li key={step.label} data-panel className={styles.panel}>
              <div className={styles.copy} data-copy>
              <span className={styles.big} aria-hidden="true">{pad(i + 1)}</span>
              <div className={styles.panelBody}>
                <p className={styles.panelLabel}>
                  <span className="visually-hidden">Step {i + 1}: </span>
                  {step.label}
                </p>
                <h3 className={styles.panelTitle}>{step.title}</h3>
                <p className={styles.panelText}>{step.body}</p>
                <p className={styles.deliverable}>
                  <span>Deliverable</span> {DELIVERABLES[i] ?? step.owner}
                </p>
              </div>
              </div>
              <div className={styles.figure} data-figure style={{ "--glow": ART[i]?.glow } as React.CSSProperties}>
                <span className={styles.glow} aria-hidden="true" />
                <div className={styles.tilt}>
                  <Image
                    src={ART[i]?.src ?? ART[0].src}
                    alt={ART[i]?.alt ?? step.label}
                    width={1200}
                    height={1200}
                    sizes="(min-width: 64em) 40vw, 80vw"
                    priority={i === 0}
                    className={styles.art}
                  />
                  <span className={styles.shine} aria-hidden="true" />
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div className={styles.progress} aria-hidden="true">
          <div className={styles.track}><span data-bar className={styles.bar} /></div>
          <span data-count className={styles.counter}>{`01 / ${pad(n)}`}</span>
        </div>

        <ul className={styles.rail}>
          {steps.map((step, i) => (
            <li key={step.label}>
              <button type="button" data-rail={i} className={styles.railItem} aria-label={`Step ${i + 1}: ${stepActions[step.label] ?? step.label}`}>
                <span className={styles.railNum}>{pad(i + 1)}</span>
                <span className={styles.railText}>{stepActions[step.label] ?? step.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
