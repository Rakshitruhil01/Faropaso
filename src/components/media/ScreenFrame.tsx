import type { MediaItem } from "@/content";
import { Media } from "./Media";

/** Backwards-compatible wrapper for the shell ScreenFrame API. */
export function ScreenFrame({ item, priority }: { item: MediaItem; priority?: boolean }) {
  return <Media item={item} priority={priority} frame="screen" />;
}
