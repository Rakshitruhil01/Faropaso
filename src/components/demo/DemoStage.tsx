"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { demoContent } from "@/content/demo";
import { BrowserFrame, PhoneFrame } from "./DemoFrames";
import { DemoMock } from "./DemoMock";
import styles from "./demo.module.css";

const STEP_MS = 4600;
const LAST_STEP_MS = 6200;

type Pos = { y: number; cx: number; cy: number };

/** Offset of `el` inside `page` (the positioned drawn page), ignoring any CSS transform. */
function offsetWithin(el: HTMLElement, page: HTMLElement) {
  let x = 0;
  let y = 0;
  let node: HTMLElement | null = el;
  while (node && node !== page) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { x, y };
}

/**
 * Sample demo screens on desktop, tablet and phone. It plays by itself: the pages scroll through each
 * section, a pointer moves to the next action, the checklist ticks, an email is typed and a confirmation
 * appears, then the second sample starts. It runs only while visible, pauses on hover or focus, and is
 * static with reduced motion. Buttons are optional (pause, jump to a step).
 */
export function DemoStage({ className, hideLabel = false }: { className?: string; hideLabel?: boolean }) {
  const siteIndex = 0;
  const [view, setView] = useState<"desktop" | "phone">("desktop");
  const [step, setStep] = useState(0);
  // Starts on a stable first frame; the visitor presses Play to start the walkthrough.
  const [userPaused, setUserPaused] = useState(true);
  const [inView, setInView] = useState(false);
  const [engaged, setEngaged] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [announce, setAnnounce] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const browserRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);

  const site = demoContent.sites[siteIndex];
  const total = site.steps.length;
  const signupStep = site.sections.length + 1;
  const wt = demoContent.walkthrough;
  const playing = !reduced && !userPaused && inView && !engaged && !tabHidden;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    const onVis = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      mq.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  // Run only while the stage is on screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Auto-advance (only after Play). After the last step it loops back to the first frame.
  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => {
      setStep(step + 1 < total ? step + 1 : 0);
    }, step === total - 1 ? LAST_STEP_MS : STEP_MS);
    return () => window.clearTimeout(id);
  }, [playing, step, total]);

  const measure = useCallback((root: HTMLDivElement | null, n: number): { page: HTMLElement; pos: Pos } | null => {
    const page = root?.querySelector<HTMLElement>("[data-demo-page]");
    const section = root?.querySelector<HTMLElement>(`[data-demo-step="${n}"]`);
    if (!root || !page || !section) return null;
    const em = parseFloat(getComputedStyle(page).fontSize) || 16;
    const max = Math.max(0, (page.scrollHeight - root.clientHeight) / em);
    const y = Math.min(section.offsetTop / em, max);
    const target = section.querySelector<HTMLElement>("[data-demo-target]");
    let cx = 0;
    let cy = 0;
    if (target) {
      const o = offsetWithin(target, page);
      cx = (o.x + target.offsetWidth * 0.55) / em;
      cy = (o.y + target.offsetHeight * 0.55) / em;
    }
    return { page, pos: { y, cx, cy } };
  }, []);

  useEffect(() => {
    // Batch DOM reads for all frames before writing styles (prevents layout thrashing).
    const frames = [browserRef.current, phoneRef.current].map((r) => measure(r, step));
    for (const f of frames) {
      if (!f) continue;
      f.page.style.setProperty("--demo-y", `${-f.pos.y}em`);
      f.page.style.setProperty("--cx", `${f.pos.cx}em`);
      f.page.style.setProperty("--cy", `${f.pos.cy}em`);
    }
  }, [step, view, measure]);

  const jump = (n: number) => {
    setAnnounce(true);
    setStep(n);
  };

  const live = !reduced;
  const dockLabel = step === signupStep ? site.signup.button : site.cta;

  return (
    <div
      ref={rootRef}
      className={[styles.stage, className].filter(Boolean).join(" ")}
      onPointerEnter={(e) => e.pointerType === "mouse" && setEngaged(true)}
      onPointerLeave={() => setEngaged(false)}
      onFocusCapture={() => setEngaged(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setEngaged(false);
      }}
    >
      <div className={styles.topline}>
        {hideLabel ? <span /> : (
          <p className={styles.sampleLabel}>
            <span className={styles.sampleDot} aria-hidden="true" data-playing={playing ? "true" : "false"} />
            {demoContent.label}
          </p>
        )}
        <div className={styles.tabs} role="group" aria-label={demoContent.viewsLabel}>
          {(["desktop", "phone"] as const).map((v) => (
            <button key={v} type="button" className={styles.tab} aria-pressed={view === v} onClick={() => { setView(v); setAnnounce(true); }}>
              {demoContent.devices[v]}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.devices} data-site={site.id} data-view={view}>
        {view === "desktop" ? (
          <BrowserFrame title={demoContent.frameTitles[site.id]} label={demoContent.alt[site.id]} className={styles.deviceBrowser}>
            <div ref={browserRef} className={styles.viewport}>
              <DemoMock site={site} variant="desktop" live={live} active={step} />
            </div>
          </BrowserFrame>
        ) : (
          <PhoneFrame label={`${demoContent.devices.phone}: ${demoContent.alt[site.id]}`} className={styles.devicePhone}>
            <div ref={phoneRef} className={styles.viewport}>
              <DemoMock site={site} variant="phone" live={live} active={step} />
            </div>
            <div className={styles.dock} aria-hidden="true">
              <span key={dockLabel} className={styles.dockBtn}>{dockLabel}</span>
            </div>
          </PhoneFrame>
        )}
      </div>
      <div className={styles.controls} role="group" aria-label={wt.group}>
        <ol key={`${site.id}-${view}`} className={styles.progress}>
          {site.steps.map((s, i) => (
            <li key={s.title}>
              <button
                type="button"
                className={styles.seg}
                aria-label={wt.goTo(i + 1)}
                aria-current={i === step ? "step" : undefined}
                data-state={i < step ? "done" : i === step ? "now" : "next"}
                data-running={i === step ? (playing ? "true" : "paused") : "false"}
                style={{ "--step-ms": `${i === total - 1 ? LAST_STEP_MS : STEP_MS}ms` } as React.CSSProperties}
                onClick={() => jump(i)}
              >
                <span className={styles.segFill} />
              </button>
            </li>
          ))}
        </ol>
        {!reduced && (
          <button
            type="button"
            className={styles.ctrl}
            aria-pressed={userPaused}
            onClick={() => {
              setAnnounce(true);
              setUserPaused((p) => !p);
            }}
          >
            {userPaused ? wt.play : wt.pause}
          </button>
        )}
        <p className={styles.caption} aria-live={announce && !playing ? "polite" : "off"}>
          <strong>{wt.status(step + 1, total)}: {site.steps[step].title}.</strong> {site.steps[step].text}
        </p>
      </div>
    </div>
  );
}
