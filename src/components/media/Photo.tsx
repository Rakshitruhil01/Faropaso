import Image from "next/image";
import { isDisplayable, type MediaItem } from "@/content";
import styles from "./Photo.module.css";

interface PhotoProps {
  item: MediaItem | undefined;
  sizes?: string;
  priority?: boolean;
  /** CSS aspect ratio for the frame; defaults to the image's own ratio. */
  ratio?: string;
  className?: string;
}

/** Cropped photo in a rounded frame. Renders nothing unless the media is approved or temporary stock. */
export function Photo({ item, sizes = "(min-width: 64rem) 40vw, 100vw", priority = false, ratio, className }: PhotoProps) {
  if (!isDisplayable(item)) return null;
  return (
    <div className={[styles.frame, className].filter(Boolean).join(" ")} style={{ aspectRatio: ratio ?? `${item.width} / ${item.height}` }}>
      <Image src={item.src} alt={item.alt} fill sizes={sizes} priority={priority} className={styles.img} />
    </div>
  );
}
