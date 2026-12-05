/** Shared motion helpers and tokens (mirrors the CSS custom properties in styles/tokens.css). */

export const MOTION = {
  easeOut: "cubic-bezier(.22, 1, .36, 1)",
  easeInOut: "cubic-bezier(.65, 0, .35, 1)",
  easeSpring: "cubic-bezier(.34, 1.56, .64, 1)",
  durFast: 200,
  durBase: 400,
  durSlow: 700,
  stagger: 60,
} as const;

/** True when the visitor asked for reduced motion, or the NEXT_PUBLIC_MOTION=off flag is set. */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return true;
  if (document.documentElement.getAttribute("data-motion") === "off") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** True for a precise hover pointer (desktop mouse/trackpad). Gate magnetic and cursor effects on this. */
export function canHoverFine(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}
