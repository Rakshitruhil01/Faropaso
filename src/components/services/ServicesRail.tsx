"use client";

import { useEffect, useRef } from "react";
import styles from "./Services.module.css";

const DESKTOP = "(min-width: 64em) and (prefers-reduced-motion: no-preference)";

/**
 * Cards in one row. Without JS, on phones and with reduced motion it is a normal swipeable row.
 * On desktop the stage stays in place while the page scrolls, and the row slides right to left
 * until the last card. Plain sticky positioning plus a transform: no scroll hijacking.
 */
export function ServicesRail({ head, children }: { head: React.ReactNode; children: React.ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const w = wrap.current;
    const t = track.current;
    const b = bar.current;
    if (!w || !t || !b) return;
    const mq = window.matchMedia(DESKTOP);
    let dist = 0;
    let raf = 0;

    const update = () => {
      raf = 0;
      const span = w.offsetHeight - window.innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -w.getBoundingClientRect().top / span)) : 0;
      t.style.transform = `translate3d(${-p * dist}px,0,0)`;
      b.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const measure = () => {
      dist = Math.max(0, t.scrollWidth - (t.parentElement?.clientWidth ?? 0));
      w.style.height = `${dist + window.innerHeight}px`;
      update();
    };
    const on = () => {
      w.setAttribute("data-rail", "on");
      measure();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", measure);
    };
    const off = () => {
      w.removeAttribute("data-rail");
      w.style.height = "";
      t.style.transform = "";
      b.style.transform = "";
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
    };
    const apply = () => (mq.matches ? (off(), on()) : off());
    apply();
    mq.addEventListener("change", apply);
    // Images and fonts change the row's width after first paint.
    const ro = new ResizeObserver(() => mq.matches && measure());
    ro.observe(t);
    return () => {
      mq.removeEventListener("change", apply);
      ro.disconnect();
      off();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={wrap} className={styles.rail}>
      <div className={styles.stage}>
        {head}
        <div className={styles.viewport}>
          <div ref={track} className={styles.track}>{children}</div>
        </div>
        <div className={styles.progress} aria-hidden="true"><span ref={bar} /></div>
      </div>
    </div>
  );
}
