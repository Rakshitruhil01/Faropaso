import type { MediaItem } from "./types";

/** Media registry. Replace placeholder entries by editing src/width/height/alt and setting placeholder:false, permission:"approved". */
export const media: Record<string, MediaItem> = {
  "hero-screen": {
    key: "hero-screen",
    src: "",
    width: 1440,
    height: 900,
    alt: "PLACEHOLDER: desktop screen of the featured build",
    permission: "pending",
    placeholder: true,
  },
  "hero-screen-mobile": {
    key: "hero-screen-mobile",
    src: "",
    width: 390,
    height: 844,
    alt: "PLACEHOLDER: mobile screen of the featured build",
    permission: "pending",
    placeholder: true,
  },
};

const UNSPLASH_CREDIT = "Unsplash (Unsplash License). Photographer credit to add or replace with owner media.";

function unsplash(key: string, id: string, alt: string, width = 1600, height = 1067): MediaItem {
  return {
    key,
    src: `https://images.unsplash.com/photo-${id}?w=${width}&h=${height}&fit=crop&auto=format&q=80`,
    width,
    height,
    alt,
    credit: UNSPLASH_CREDIT,
    sourceUrl: `https://images.unsplash.com/photo-${id}`,
    permission: "temporary-stock",
    placeholder: true,
  };
}

/**
 * Temporary stock photography (atmosphere only, never presented as client work or as the team).
 * To swap: replace an entry with an owner-supplied local file and permission "approved".
 */
export const stockMedia = {
  studioDesign: unsplash("studio-design", "1522542550221-31fd19575a2d", "Hand-drawn wireframes for a web page laid out on a desk"),
  studioBuild: unsplash("studio-build", "1517694712202-14dd9538aa97", "Laptop on a white desk showing code in an editor"),
  studioReview: unsplash("studio-review", "1587440871875-191322ee64b0", "Hands reviewing printed layouts and sticky notes around a laptop"),
  workDesk: unsplash("work-desk", "1498050108023-c5249f4df085", "Laptop and monitor on a bright desk in a quiet workspace", 1600, 1200),
  processWall: unsplash("process-wall", "1531403009284-440f080d1e12", "Hand arranging printed screen layouts on a planning wall", 1200, 1400),
  aboutDesk: unsplash("about-desk", "1486312338219-ce68d2c6f44d", "Hands typing on a laptop keyboard", 1600, 900),
} satisfies Record<string, MediaItem>;

/** Production rule: only approved, non-placeholder media with a src is rendered. */
export function isPublishable(m: MediaItem | undefined): m is MediaItem {
  return !!m && m.permission === "approved" && !m.placeholder && m.src !== "";
}

/** Decorative stock or approved media that may render in every environment. */
export function isDisplayable(m: MediaItem | undefined): m is MediaItem {
  if (!m || m.src === "") return false;
  return m.permission === "temporary-stock" || isPublishable(m);
}
