/* eslint-disable @next/next/no-img-element -- project images are clipped, scaled and panned by class (see page-projects.css); sizes are set here and the only remote host is the registered stock-photo one. */
import type { MediaItem } from "@/content/types";

/**
 * A project photo. Stand-in stock is decorative (alt ""), so a screen reader is not read a photo that has
 * nothing to do with the project; owner-supplied images (placeholder false) keep their real alt text.
 */
export function ProjectImage({ item, className, eager = false }: { item: MediaItem; className?: string; eager?: boolean }) {
  return (
    <img
      className={className}
      src={item.src}
      width={item.width}
      height={item.height}
      alt={item.placeholder ? "" : item.alt}
      loading={eager ? undefined : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
    />
  );
}
