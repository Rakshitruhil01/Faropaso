"use client";

import { useEffect, useRef } from "react";
import { canHoverFine, prefersReducedMotion } from "@/lib/motion";

const MAX = 8; // px, maximum pull

/** Magnetic pull for a primary call to action. Desktop pointer only; transform only; cleans up on unmount. */
export function Magnetic({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !canHoverFine() || prefersReducedMotion()) return;
    let raf = 0;
    let tx = 0;
    let ty = 0;
    const paint = () => {
      raf = 0;
      el.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      tx = Math.max(-1, Math.min(1, dx)) * MAX;
      ty = Math.max(-1, Math.min(1, dy)) * MAX;
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
      if (!raf) raf = requestAnimationFrame(paint);
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <span ref={ref} className={className} style={{ display: "inline-block", transition: "transform 300ms cubic-bezier(.22, 1, .36, 1)", willChange: "transform" }}>
      {children}
    </span>
  );
}
