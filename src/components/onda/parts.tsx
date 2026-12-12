/* eslint-disable @next/next/no-img-element -- the Onda scenes clip, scale and pan raw <img> elements by class; sizing and lazy loading are set here, and the remote host is limited to registered stock photos. */
import type { CSSProperties } from "react";
import type { MediaItem } from "@/content/types";

/** Custom properties (--len, --x, --y) read by the Onda CSS. */
export function vars(v: Record<string, string | number>): CSSProperties {
  return v as CSSProperties;
}

export function Dot({ className = "" }: { className?: string }) {
  return <span className={`m-dot${className ? ` ${className}` : ""}`} aria-hidden="true" />;
}

export function Arrow({ className = "m-link__arrow" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M2 8h11M9 3.5 13.5 8 9 12.5" />
    </svg>
  );
}

/** Up-and-right arrow for links that lead to a different page or section of work. Hover nudges it along its own axis. */
export function ArrowOut({ className = "m-link__arrow m-link__arrow--out" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 12 12 4M5.5 4H12v6.5" />
    </svg>
  );
}

function BtnArrow() {
  return (
    <svg className="btn-arrow" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 12 12 4M5.5 4H12v6.5" />
    </svg>
  );
}

/**
 * The one primary call to action: solid violet, 54px tall, arrow that nudges on hover. One per group of actions.
 * Styles: `.m-btn--cta` in onda-local/chrome.css.
 */
export function PrimaryCta({ href, label, className = "" }: { href: string; label: string; className?: string }) {
  return (
    <a className={`m-btn m-btn--cta${className ? ` ${className}` : ""}`} href={href}>
      <span className="m-btn__label">{label}</span>
      <BtnArrow />
    </a>
  );
}

/** Secondary action beside a PrimaryCta: outlined, same height, lower emphasis. */
export function GhostCta({ href, label, className = "" }: { href: string; label: string; className?: string }) {
  return (
    <a className={`m-btn-ghost${className ? ` ${className}` : ""}`} href={href}>
      <span>{label}</span>
      <BtnArrow />
    </a>
  );
}

/** Text link with the template's trailing arrow. `out` swaps in the up-right arrow used for portfolio links. */
export function ArrowLink({ href, label, className = "m-link", out = false }: { href: string; label: string; className?: string; out?: boolean }) {
  return (
    <a className={className} href={href}>
      <span className="m-link__label">{label}</span>
      {out ? <ArrowOut /> : <Arrow />}
    </a>
  );
}

/**
 * Temporary stock photo from the media registry. They are atmosphere only (see media.ts), never project
 * screens or the team, so they are decorative (alt="") and the real description stays in the registry.
 */
export function Stock({
  item,
  className,
  eager = false,
  width,
  height,
}: {
  item: MediaItem;
  className?: string;
  eager?: boolean;
  /** Intrinsic ratio the CSS expects; defaults to the registry size. */
  width?: number;
  height?: number;
}) {
  return (
    <img
      className={className}
      src={item.src}
      width={width ?? item.width}
      height={height ?? item.height}
      alt=""
      loading={eager ? undefined : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
    />
  );
}
