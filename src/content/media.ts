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
  hero: unsplash("home-hero", "1754738381783-f9a2847bfef2", "Purple abstract 3D shape", 940, 940),
  cases: [
    unsplash("home-case-1", "1620802090791-fd9420668913", "A rider on an electric bike on a seaside promenade under a wide blue sky", 1140, 713),
    unsplash("home-case-2", "1713371690087-baafaf440240", "A smiling woman in an orange sweater against a lilac wall", 1140, 713),
    unsplash("home-case-3", "1587241321921-91a834d6d191", "A baker in front of warmly lit wooden shelves of bread", 1140, 713),
    unsplash("home-case-4", "1544213456-bc37cb97df74", "Visitors walking among white statues in a gallery with blue walls", 1140, 713),
    unsplash("home-case-5", "1614149162883-504ce4d13909", "Black wireless headphones lit in red and blue", 1360, 850),
  ],
  partners: [
    unsplash("home-partner-1", "1594386245199-289c2fe0bd0a", "A sunset sky and a wing seen through an airplane window", 1460, 1826),
    unsplash("home-partner-2", "1532713107108-dfb5d8d2fc42", "A barista pouring milk into a latte", 1460, 1826),
    unsplash("home-partner-3", "1658296777645-0f389d06867c", "A hiker with a backpack standing on a rock above green mountains", 1460, 1826),
    unsplash("home-partner-4", "1558324190-c940eb141401", "Rows of arcade machines glowing with neon light", 1460, 1826),
    unsplash("home-partner-5", "1641675301559-468f9f4ca037", "A cyclist riding past a red-brick city hall under a blue sky", 1460, 1826),
    unsplash("home-partner-6", "1761234852163-23f2ededd04e", "A nurse comforting a young child on a sofa", 1460, 1826),
  ],
  services: [
    unsplash("home-service-1", "1617825295690-28ae56c56135", "Pink and green printed boxes stacked together", 1440, 1080),
    unsplash("home-service-2", "1601972599720-36938d4ecd31", "A hand holding a phone that shows a food ordering app", 1440, 1080),
    unsplash("home-service-3", "1720175646447-e37d994007fc", "A large advertisement on the side of a city building", 1440, 1080),
    unsplash("home-service-4", "1512758017271-d7b84c2113f1", "A wall of printed sticky notes from a research workshop", 1440, 1080),
    unsplash("home-service-5", "1769675353367-e581059c7c43", "Violet light trails curving across a dark background", 1440, 1080),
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
    unsplash("home-closing-1", "1617825295690-28ae56c56135", "Pink and green printed boxes stacked together", 640, 480),
    unsplash("home-closing-2", "1558324190-c940eb141401", "Rows of arcade machines glowing with neon light", 480, 600),
    unsplash("home-closing-3", "1614149162883-504ce4d13909", "Black wireless headphones lit in red and blue", 640, 480),
    unsplash("home-closing-4", "1769675353367-e581059c7c43", "Violet light trails curving across a dark background", 640, 480),
    unsplash("home-closing-5", "1658296777645-0f389d06867c", "A hiker with a backpack standing on a rock above green mountains", 480, 600),
    unsplash("home-closing-6", "1713371690087-baafaf440240", "A smiling woman in an orange sweater against a lilac wall", 640, 480),
    unsplash("home-closing-7", "1544213456-bc37cb97df74", "Visitors walking among white statues in a gallery with blue walls", 480, 600),
    unsplash("home-closing-8", "1601972599720-36938d4ecd31", "A hand holding a phone that shows a food ordering app", 640, 480),
    unsplash("home-closing-9", "1587241321921-91a834d6d191", "A baker in front of warmly lit wooden shelves of bread", 640, 480),
  ],

  /** Stand-in portraits for the testimonials layout preview only. Real quotes use the client's own approved photo, or none. */
  people: [
    unsplash("home-person-1", "1573496359142-b8d87734a5a2", "A smiling woman in a grey blazer beside an orange wall", 800, 1000),
    unsplash("home-person-2", "1507003211169-0a1dd7228f2d", "A smiling man in a white t-shirt against a marble wall", 800, 1000),
    unsplash("home-person-3", "1500648767791-00dcc994a43e", "A man in a grey sweater against a blue-grey backdrop", 800, 1000),
  ],
};
