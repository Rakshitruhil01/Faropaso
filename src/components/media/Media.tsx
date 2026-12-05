import Image from "next/image";
import { isPublishable, type MediaItem } from "@/content";
import styles from "./Media.module.css";

export interface MediaProps {
  item: MediaItem | undefined;
  /** Responsive sizes hint for next/image. */
  sizes?: string;
  /** Set true only for above-the-fold media (disables lazy loading). */
  priority?: boolean;
  caption?: string;
  /** Shows a "View full screen" link to the original file when publishable. */
  fullScreenLink?: boolean;
  /** Visual treatment: browser-like screen or phone. Layout only. */
  frame?: "screen" | "phone" | "none";
  className?: string;
}

const isProd = process.env.NODE_ENV === "production";

/**
 * Renders a media record with a reserved aspect ratio (no layout shift).
 * Development: unpublishable media shows a labeled placeholder.
 * Production: unpublishable media renders nothing, so callers can adapt layout.
 */
export function Media({
  item,
  sizes = "(min-width: 64rem) 50vw, 100vw",
  priority = false,
  caption,
  fullScreenLink = false,
  frame = "screen",
  className,
}: MediaProps) {
  if (!item) return null;
  const publishable: boolean = isPublishable(item);
  if (!publishable && isProd) return null;

  const frameClass = frame === "phone" ? styles.phone : frame === "screen" ? styles.screen : styles.plain;
  return (
    <figure className={[styles.figure, className].filter(Boolean).join(" ")}>
      <div className={frameClass} style={{ aspectRatio: `${item.width} / ${item.height}` }}>
        {publishable ? (
          <Image
            src={item.src}
            width={item.width}
            height={item.height}
            alt={item.alt}
            sizes={sizes}
            priority={priority}
            loading={priority ? undefined : "lazy"}
            className={styles.img}
          />
        ) : (
          <div className={styles.ph} role="img" aria-label={item.alt}>
            <span className={styles.phTag}>Placeholder</span>
            <span>{frame === "phone" ? "Mobile project screen pending" : "Project screen pending"}</span>
            <span className={styles.phKey}>{item.key}</span>
          </div>
        )}
      </div>
      {(caption || (fullScreenLink && publishable)) && (
        <figcaption className={styles.caption}>
          {caption}
          {fullScreenLink && publishable && (
            <>
              {caption ? " " : ""}
              <a className="text-link" href={item.src} target="_blank" rel="noopener noreferrer">
                View full screen<span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </>
          )}
        </figcaption>
      )}
    </figure>
  );
}

/** Alias for project screens. */
export const Screen = Media;
