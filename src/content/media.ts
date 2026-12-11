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

export function unsplash(key: string, id: string, alt: string, width = 1600, height = 1067): MediaItem {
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

/** Owner-supplied homepage image in public/home (WebP). Approved, so it is shown as is. */
function local(key: string, file: string, alt: string, width: number, height: number): MediaItem {
  return { key, src: `/home/${file}.webp`, width, height, alt, permission: "approved", placeholder: false };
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

/* ---- Home page (Onda design) stock photography. Same rules as above: atmosphere only, swap for owner media later. ---- */
export const homeStock = {
  hero: local("home-hero", "hero", "A violet beacon of light rings seen through a lens", 1254, 1254),
  cases: [
    local("home-case-1", "work-1", "Tidemark guides page: a guide called Plan your week beside blue glass blocks", 1600, 1000),
    local("home-case-2", "work-2", "Portflow landing page: freight in focus, with an orange container above a ship", 1600, 1000),
    local("home-case-3", "work-3", "Atco Studio page on a tablet: light and form in a warm stone archway", 1600, 1000),
    local("home-case-4", "work-4", "Night Mile website: a race-day card and a runner in a yellow vest", 1600, 1000),
    local("home-case-5", "work-5", "Voxline phone launch page: speech to text with a waitlist button", 1600, 1000),
  ],
  partners: [
    local("home-partner-1", "bring-1", "A hand pinning blue architectural contact sheets to a wall", 1460, 1826),
    local("home-partner-2", "bring-2", "Violet letterpress type seen close up", 1460, 1826),
    local("home-partner-3", "bring-3", "A person checking a blue arch print with a pencil", 1460, 1826),
    local("home-partner-4", "bring-4", "A red flip calendar showing the number 24", 1460, 1826),
    local("home-partner-5", "bring-5", "A silver security key lit by a blue light", 1460, 1826),
    local("home-partner-6", "bring-6", "Hands holding a violet envelope with an archway proof", 1460, 1826),
  ],
  services: [
    local("home-service-1", "service-1", "A runner in a chartreuse vest sprinting on a burgundy track", 1440, 1080),
    local("home-service-2", "service-2", "An orange shipping container above stacks of teal containers", 1440, 1080),
    local("home-service-3", "service-3", "Nested arches in warm stone with soft light", 1440, 1080),
    local("home-service-4", "service-4", "Cobalt glass blocks beside an amber bridge", 1440, 1080),
    local("home-service-5", "service-5", "A presenter in headphones at a coral studio microphone", 1440, 1080),
  ],
  studio: [
    unsplash("home-studio-1", "1787647559705-d2ad3322020e", "A team working together around a desk in a colourful studio", 900, 600),
    unsplash("home-studio-2", "1643373977342-73cfc7cc0c5e", "Two colleagues laughing together on a blue chair", 420, 560),
    unsplash("home-studio-3", "1745434159123-4908d0b9df94", "A smiling designer standing in front of a warm wall", 400, 534),
    unsplash("home-studio-4", "1787647560262-ebfcf6c5f979", "Four people collaborating around a table seen from above", 920, 614),
    unsplash("home-studio-5", "1623652653308-d49d335c92eb", "A team discussing ideas in front of a wall of notes", 880, 586),
  ],
  journal: [
    unsplash("home-journal-1", "1769755409781-9e8924c57362", "A speaker on a stage addressing a large audience in a dim hall", 1140, 1426),
    unsplash("home-journal-2", "1783094269325-4ba186e8e01b", "A smiling woman working on a laptop at a bright desk", 1140, 1426),
    unsplash("home-journal-3", "1581080247486-57989c1f14ab", "Bold yellow and blue type printed on a box", 1140, 1426),
    unsplash("home-journal-4", "1542626991-cbc4e32524cc", "Handwritten sticky notes pinned to a corkboard after a research session", 1140, 1426),
  ],
  /**
   * Closing "Let's talk" section: seven small crops (same registered photos as above, requested at card size
   * so the arc stays light) shown inside generic browser and phone frames. Order matches CARDS in OndaContact.
   * They are stand-ins for future project screens, never presented as client work.
   */
  closing: [
    local("home-closing-1", "work-1", "Tidemark guides page", 640, 480),
    local("home-closing-2", "bring-4", "A red flip calendar showing the number 24", 480, 600),
    local("home-closing-3", "work-2", "Portflow landing page", 640, 480),
    local("home-closing-4", "work-4", "Night Mile website", 640, 480),
    local("home-closing-5", "bring-5", "A silver security key lit by a blue light", 480, 600),
    local("home-closing-6", "work-3", "Atco Studio page on a tablet", 640, 480),
    local("home-closing-7", "bring-6", "Hands holding a violet envelope with an archway proof", 480, 600),
    local("home-closing-8", "service-4", "Cobalt glass blocks beside an amber bridge", 640, 480),
    local("home-closing-9", "service-1", "A runner in a chartreuse vest sprinting on a burgundy track", 640, 480),
  ],

  /** Stand-in portraits for the testimonials layout preview only. Real quotes use the client's own approved photo, or none. */
  people: [
    unsplash("home-person-1", "1573496359142-b8d87734a5a2", "A smiling woman in a grey blazer beside an orange wall", 800, 1000),
    unsplash("home-person-2", "1507003211169-0a1dd7228f2d", "A smiling man in a white t-shirt against a marble wall", 800, 1000),
    unsplash("home-person-3", "1500648767791-00dcc994a43e", "A man in a grey sweater against a blue-grey backdrop", 800, 1000),
  ],
};
