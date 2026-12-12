import { unsplash } from "./media";
import type { MediaItem } from "./types";

/**
 * Projects section (/projects and /projects/[slug]). Edit copy and swap images here, not in JSX.
 *
 * Every entry below is a SAMPLE: invented brand, invented scope, stand-in stock photography. `sample: true`
 * shows a "Sample" label on the cards of the projects page. When a real, approved project replaces an entry,
 * set `sample: false`, fill the real copy and point the `images` at owner-supplied files
 * (src, width, height, alt, permission "approved", placeholder false). Nothing else needs to change.
 *
 * Writing rule: plain words a customer would use. No tool or developer jargon in titles or steps.
 */
export interface ProjectStat {
  value: string;
  label: string;
}

export interface ProjectStep {
  title: string;
  text: string;
  deliverables: string[];
}

export interface ProjectPhase {
  /** Anchor on the page, used by the "What we did" cards. */
  id: "branding" | "website";
  title: string;
  intro: string;
  steps: ProjectStep[];
  outcome: string;
  /** One image renders full width; two render side by side. */
  figures: MediaItem[];
}

export interface Project {
  slug: string;
  name: string;
  sample: boolean;
  /** Initial and colours for the square brand tile until a real logo is supplied. */
  mark: { letter: string; bg: string; fg: string };
  /** Short description for search results and sharing. */
  summary: string;
  /** Case page headline. */
  title: string;
  lead: string;
  industry: string;
  services: string[];
  about: string[];
  stats: [ProjectStat, ProjectStat];
  challenge: string;
  processIntro: string;
  /** The brand kit shown in the Branding part. */
  brand: {
    colors: { name: string; hex: string }[];
    fonts: { role: string; name: string }[];
  };
  /** Always two parts, in this order: Branding, then Website Design and Development. */
  phases: [ProjectPhase, ProjectPhase];
  results: string[];
  team: string[];
  tools: string[];
  images: {
    /** Card and full-bleed hero, 16:9. */
    hero: MediaItem;
    /** Tall image beside the wide one under the stats. */
    aboutTall: MediaItem;
    aboutWide: MediaItem;
    /** Full-width image shown before the process part. */
    process: MediaItem;
  };
}

/** Same closing text on every case. */
export const projectApproach =
  "Good results start with good conversation. We work closely with your team at every step: one person to talk to, one round of feedback at a time, and your approval before anything goes live. If you want the same care for your product, get in touch and we will plan it with you.";

/** The two things every project covers. Shown as two cards before the detailed steps. */
export const projectServices = [
  {
    id: "branding",
    title: "Branding",
    text: "Your name, logo, colours and fonts, so people recognise you everywhere they meet you.",
  },
  {
    id: "website",
    title: "Website Design and Development",
    text: "Pages that look great, work on every screen and are ready for your visitors on day one.",
  },
] as const;

export const projectsPage = {
  title: "Our Work",
  lead: "A look at how we take a launch from first idea to live website: the problem, the choices we made, how we built it and how we handed it over. Every project follows the same path, so you can see how yours would go.",
  note: "Concept projects: original FAROPASO work for invented brands, shown with stand-in photos. Real client work is added once the client approves it.",
  caseCta: { title: "Want to talk about your product with our team?", button: "Start a Project" },
  otherCases: "Other projects",
  stripLabel: "More from our projects",
} as const;

/** Stock ids already registered in media.ts. Each call crops the same photo to the slot it fills. */
const photo = (slug: string, role: string, id: string, alt: string, w: number, h: number): MediaItem =>
  unsplash(`project-${slug}-${role}`, id, alt, w, h);

const ID = {
  ebike: "1620802090791-fd9420668913",
  orange: "1713371690087-baafaf440240",
  baker: "1587241321921-91a834d6d191",
  gallery: "1544213456-bc37cb97df74",
  headphones: "1614149162883-504ce4d13909",
  wing: "1594386245199-289c2fe0bd0a",
  barista: "1532713107108-dfb5d8d2fc42",
  hiker: "1658296777645-0f389d06867c",
  arcade: "1558324190-c940eb141401",
  cyclist: "1641675301559-468f9f4ca037",
  nurse: "1761234852163-23f2ededd04e",
  boxes: "1617825295690-28ae56c56135",
  phone: "1601972599720-36938d4ecd31",
  billboard: "1720175646447-e37d994007fc",
  notes: "1512758017271-d7b84c2113f1",
  violet: "1769675353367-e581059c7c43",
  wireframes: "1522542550221-31fd19575a2d",
  code: "1517694712202-14dd9538aa97",
  review: "1587440871875-191322ee64b0",
  desk: "1498050108023-c5249f4df085",
  wall: "1531403009284-440f080d1e12",
  typing: "1486312338219-ce68d2c6f44d",
} as const;

export const projects: Project[] = [
  {
    slug: "northwind-pay",
    name: "Northwind Pay",
    sample: true,
    mark: { letter: "N", bg: "#6c3cff", fg: "#ffffff" },
    summary: "A new brand and a one-scroll launch website that makes a payments product easy to understand.",
    title: "Making a payments product easy to understand in one scroll",
    lead: "A new brand and a launch website for a business payments product, ready in five working days",
    industry: "Money and payments",
    services: ["Branding", "Website Design", "Website Development"],
    about: [
      "Northwind Pay is a sample payments product that lets small businesses send and receive money across borders without waiting days for it. It stands in for the kind of product we often launch: one clear promise, a few features and one action.",
      "The goal was a brand people trust and a single website that takes a visitor from the ad they clicked to signing up for the waiting list, on phone and on computer.",
    ],
    stats: [
      { value: "5", label: "Working days to a first version" },
      { value: "1", label: "Clear action on the page" },
    ],
    challenge:
      "The product had three kinds of customers and a dozen features, and the first draft tried to speak to everyone at once. People coming from the launch ad needed one good reason to sign up before anything else. The brand and the website both had to say what the product does, show it working and get out of the way.",
    processIntro:
      "We worked on the brand and the website together, with one person to talk to and a written plan of what \"done\" means. We kept everything small on purpose: each part is there because it helps a visitor take the next step.",
    brand: {
      colors: [
        { name: "Violet", hex: "#6c3cff" },
        { name: "Night", hex: "#0d0c11" },
        { name: "Mist", hex: "#efeef4" },
        { name: "Mint", hex: "#2bd4a0" },
      ],
      fonts: [
        { role: "Headings", name: "Sora" },
        { role: "Text", name: "Inter" },
      ],
    },
    phases: [
      {
        id: "branding",
        title: "Branding",
        intro:
          "A payments brand has to feel safe and simple at the same time. We started with how people talk about money and built the look from there.",
        steps: [
          {
            title: "Getting to know the company",
            text: "We talked with the founders about who they serve, what they promise and what makes them different. We also looked at other payment brands to see where Northwind Pay could stand apart.",
            deliverables: ["Short brand summary", "Look at other brands"],
          },
          {
            title: "Finding the look",
            text: "We showed three possible directions on simple mood boards. The team chose the one that felt calm, clear and modern, and we planned the rest around it.",
            deliverables: ["Three mood boards", "Chosen direction"],
          },
          {
            title: "Logo, colours and fonts",
            text: "We drew a simple name mark and picked a violet-led set of colours with one fresh accent. Two easy-to-read fonts keep headings and text clear.",
            deliverables: ["Logo", "Colour set", "Font pair"],
          },
          {
            title: "Brand guide",
            text: "We wrote a short guide that shows how to use the logo, colours and fonts, so anyone on the team can make something that looks right.",
            deliverables: ["Brand guide", "Logo files"],
          },
        ],
        outcome:
          "Northwind Pay now has a brand that feels trustworthy and easy, and a guide that keeps every poster, email and page looking like one company.",
        figures: [
          photo("northwind-pay", "brand-a", ID.violet, "Violet light trails curving across a dark background", 1200, 1200),
          photo("northwind-pay", "brand-b", ID.boxes, "Pink and green printed boxes stacked together", 1200, 1200),
        ],
      },
      {
        id: "website",
        title: "Website Design and Development",
        intro:
          "With the brand ready, we planned, designed and built the website in one smooth flow. Each step was checked with the team before we moved on.",
        steps: [
          {
            title: "Planning the story",
            text: "We agreed who the website is for and what they should do. The headline, the short text and the main button were all written for that one visitor.",
            deliverables: ["Page message", "Headline choices"],
          },
          {
            title: "Planning the pages",
            text: "We laid out six sections in the order a new visitor asks questions: what is it, why is it different, how does it work, who uses it, what does it cost to start, and how do I join.",
            deliverables: ["Section list", "Simple sketches"],
          },
          {
            title: "Designing the pages",
            text: "We used the new brand to design every section for phone and computer. Product screens sit inside simple frames so the product speaks for itself.",
            deliverables: ["Phone and computer designs", "Page styles"],
          },
          {
            title: "Building the website",
            text: "We turned the approved designs into a real website that looks right on every screen, loads quickly and is easy to edit later.",
            deliverables: ["Finished website", "Easy-to-edit sections"],
          },
          {
            title: "Testing everything",
            text: "We tried the website on different phones, tablets and computers, checked that the signup form works, and fixed anything a visitor might notice.",
            deliverables: ["Device checks", "Working signup form"],
          },
          {
            title: "Going live and handing over",
            text: "After a last round of checks, the website went live. We gave the team all the files, their logins and a short video that shows how everything works.",
            deliverables: ["Live website", "Files and logins", "How-to video"],
          },
        ],
        outcome:
          "The team has a website they can edit themselves, with everything they need to keep it running and no need to wait for us.",
        figures: [photo("northwind-pay", "web", ID.wireframes, "Hand-drawn wireframes for a web page laid out on a desk", 1600, 900)],
      },
    ],
    results: [
      "One focused website replaced a long list of features, so the message fits in a single scroll",
      "A brand guide keeps every future page, email and poster looking like the same company",
      "Reviews stayed with one person and one round of changes, so the schedule held",
      "The team owns the files and can publish changes without us",
    ],
    team: ["1 Project lead", "1 Brand designer", "1 Website designer", "1 Web developer", "1 Tester"],
    tools: ["Figma (design)", "Next.js (website)", "Vercel (hosting)"],
    images: {
      hero: photo("northwind-pay", "hero", ID.violet, "Violet light trails curving across a dark background", 1920, 1080),
      aboutTall: photo("northwind-pay", "about-tall", ID.phone, "A hand holding a phone that shows an ordering app", 980, 1180),
      aboutWide: photo("northwind-pay", "about-wide", ID.desk, "Laptop and monitor on a bright desk in a quiet workspace", 1600, 1056),
      process: photo("northwind-pay", "process", ID.notes, "A wall of printed sticky notes from a research workshop", 1600, 900),
    },
  },
  {
    slug: "lumen-health",
    name: "Lumen Health",
    sample: true,
    mark: { letter: "L", bg: "#ffd166", fg: "#0d0c11" },
    summary: "A warm, easy-to-read brand and website for a medicine reminder app.",
    title: "Giving a medicine reminder app a calm and trusted look",
    lead: "A caring brand and an easy-to-read website for a reminder app that helps people take their medicine on time",
    industry: "Health",
    services: ["Branding", "Website Design", "Website Development"],
    about: [
      "Lumen Health is a sample reminder app that helps people stick to their treatment with gentle prompts and a simple daily view. It stands in for products whose customers are worried, busy or both, and where clarity matters more than flash.",
      "The brand and the website had to feel kind and trustworthy, be easy to read for older visitors and people who use screen readers, and still make the next step obvious.",
    ],
    stats: [
      { value: "5", label: "Working days to a first version" },
      { value: "AA", label: "Reading standard we aimed for" },
    ],
    challenge:
      "People lose trust the moment a health website feels pushy or confusing. The first draft used long medical words and small grey text. We needed a brand that felt warm, and a website that spoke plainly, was easy to read for everyone and still led to one clear action.",
    processIntro:
      "We started with how it should feel to read: text size, contrast, spacing and the order of ideas came first, and decoration came last. We also tested every part with a keyboard and a screen reader before approval.",
    brand: {
      colors: [
        { name: "Sun", hex: "#ffd166" },
        { name: "Ink", hex: "#1f1d26" },
        { name: "Cloud", hex: "#f6f3ec" },
        { name: "Leaf", hex: "#2f9e6e" },
      ],
      fonts: [
        { role: "Headings", name: "Lora" },
        { role: "Text", name: "Source Sans" },
      ],
    },
    phases: [
      {
        id: "branding",
        title: "Branding",
        intro:
          "The brand needed to feel like a kind person explaining things. We built it around warmth, clear words and colours that are easy on the eyes.",
        steps: [
          {
            title: "Listening to patients and caregivers",
            text: "We spoke with the team about the people who use the app and how they feel when they open it. This told us the brand should feel gentle, not clinical.",
            deliverables: ["Short brand summary", "Voice notes"],
          },
          {
            title: "Finding the look",
            text: "We tried sunny, soft shapes against calm, dark text. The team picked the direction that felt friendly but still serious about health.",
            deliverables: ["Mood boards", "Chosen direction"],
          },
          {
            title: "Logo, colours and fonts",
            text: "A rounded sun-like mark, a warm yellow with a deep ink colour, and fonts that stay readable at large and small sizes. Every colour pair was checked for easy reading.",
            deliverables: ["Logo", "Checked colour set", "Font pair"],
          },
          {
            title: "Brand guide",
            text: "A short guide with simple do and don't examples helps the team and their partners use the brand the same way every time.",
            deliverables: ["Brand guide", "Logo files"],
          },
        ],
        outcome:
          "Lumen Health looks warm and sounds clear, and every colour and font choice was made with easy reading in mind.",
        figures: [
          photo("lumen-health", "brand-a", ID.orange, "A smiling woman in an orange sweater against a lilac wall", 1200, 1200),
          photo("lumen-health", "brand-b", ID.nurse, "A nurse comforting a young child on a sofa", 1200, 1200),
        ],
      },
      {
        id: "website",
        title: "Website Design and Development",
        intro:
          "Making the website easy to use was part of every step, not something we checked at the end.",
        steps: [
          {
            title: "Planning the words",
            text: "We rewrote headings and short texts in plain language and cut anything a visitor would have to look up. Buttons use words people actually say.",
            deliverables: ["Plain-language text", "Tone guide"],
          },
          {
            title: "Planning the pages",
            text: "Sections alternate between short text and pictures of the app, so the page never turns into a wall of words. The order follows the questions a worried visitor asks.",
            deliverables: ["Section list", "Simple sketches"],
          },
          {
            title: "Designing the pages",
            text: "Large text, wide spacing and strong contrast make the pages easy to read on a small phone screen. Every button and link has a clear highlight when selected.",
            deliverables: ["Phone and computer designs", "Page styles"],
          },
          {
            title: "Building the website",
            text: "We built the pages so they make sense even without any styling, with clear headings, labelled form fields and descriptive links.",
            deliverables: ["Finished website", "Labelled signup form"],
          },
          {
            title: "Testing with real tools",
            text: "We went through the pages using only a keyboard and using a screen reader, on phone and computer, and fixed every place where it felt confusing.",
            deliverables: ["Keyboard check", "Screen reader check"],
          },
          {
            title: "Going live and handing over",
            text: "Movement on the page is gentle and switches off for visitors who ask for less motion. We then went live and handed over the files, logins and a short how-to video.",
            deliverables: ["Live website", "Files and logins", "How-to video"],
          },
        ],
        outcome:
          "The website went live with ease of use checked at every step, and the team has a short guide for keeping it that way when they change the text.",
        figures: [photo("lumen-health", "web", ID.typing, "Hands typing on a laptop keyboard", 1600, 900)],
      },
    ],
    results: [
      "Plain words and larger text make the pages easier to read on a small screen",
      "Colours and buttons were checked for easy reading in the brand and again on the website",
      "Gentle movement switches off for people who prefer a calmer page",
      "The team can change the text safely using the short guide we gave them",
    ],
    team: ["1 Project lead", "1 Writer", "1 Brand designer", "1 Website designer", "1 Web developer", "1 Tester"],
    tools: ["Figma (design)", "Next.js (website)", "Vercel (hosting)"],
    images: {
      hero: photo("lumen-health", "hero", ID.nurse, "A nurse comforting a young child on a sofa", 1920, 1080),
      aboutTall: photo("lumen-health", "about-tall", ID.orange, "A smiling woman in an orange sweater against a lilac wall", 980, 1180),
      aboutWide: photo("lumen-health", "about-wide", ID.wing, "A sunset sky and a wing seen through an airplane window", 1600, 1056),
      process: photo("lumen-health", "process", ID.hiker, "A hiker with a backpack standing on a rock above green mountains", 1600, 900),
    },
  },
  {
    slug: "brightloop-analytics",
    name: "Brightloop",
    sample: true,
    mark: { letter: "B", bg: "#0d0c11", fg: "#ffffff" },
    summary: "A fresh brand and a connected, easy-to-grow website for a business reporting tool.",
    title: "Turning a pile of pages into one clear company website",
    lead: "A refreshed brand and a twelve-page website for a business reporting tool, built so the team can keep adding pages",
    industry: "Business software",
    services: ["Branding", "Website Redesign", "Website Development"],
    about: [
      "Brightloop is a sample reporting tool for product teams. It stands in for software companies that outgrow a single page and need a full website: a home page, a product tour, examples, prices and a page that compares them with others.",
      "The old website had grown one page at a time and no longer told one story. We refreshed the brand, kept what worked, reorganised the rest and rebuilt the pages in a way the team can easily grow.",
    ],
    stats: [
      { value: "12", label: "Pages that share five layouts" },
      { value: "2", label: "Weeks to a first version" },
    ],
    challenge:
      "Every page had been written by a different person at a different time, so the product was described four different ways and the price page disagreed with the home page. The marketing team wanted to add pages without waiting for a developer, and visitors needed a clear path from the product to a price.",
    processIntro:
      "We reviewed every page, kept the ones that worked and rebuilt the rest around one shared look. The work ran in two parts: a brand that ties everything together, then a website that is easy to grow.",
    brand: {
      colors: [
        { name: "Charcoal", hex: "#0d0c11" },
        { name: "Spark", hex: "#ff7a59" },
        { name: "Paper", hex: "#ffffff" },
        { name: "Sky", hex: "#8cc8ff" },
      ],
      fonts: [
        { role: "Headings", name: "Manrope" },
        { role: "Text", name: "Inter" },
      ],
    },
    phases: [
      {
        id: "branding",
        title: "Branding",
        intro:
          "The old logo and colours were used differently on every page. We gave the company one simple look that works across the website, the app and slides.",
        steps: [
          {
            title: "Looking at what existed",
            text: "We collected every place the brand appeared and marked what to keep, change or drop. This showed how much the look had drifted over time.",
            deliverables: ["Brand check", "Keep, change, drop list"],
          },
          {
            title: "Finding one voice",
            text: "We wrote one clear way to describe the product and its customers, so the home page, product page and price page finally say the same thing.",
            deliverables: ["Company story", "Key phrases"],
          },
          {
            title: "Logo, colours and fonts",
            text: "A tidier logo, a bold charcoal and coral colour set, and a clean headline font. Everything is simple enough to reuse on slides and social posts.",
            deliverables: ["Refreshed logo", "Colour set", "Font pair"],
          },
          {
            title: "Brand guide",
            text: "A practical guide with examples for the website, slides and emails, so new team members can follow it from their first day.",
            deliverables: ["Brand guide", "Slide template"],
          },
        ],
        outcome:
          "Brightloop now looks and sounds like one company, from the logo on a slide to the buttons on the website.",
        figures: [
          photo("brightloop-analytics", "brand-a", ID.desk, "Laptop and monitor on a bright desk in a quiet workspace", 1200, 1200),
          photo("brightloop-analytics", "brand-b", ID.wall, "Hand arranging printed screen layouts on a planning wall", 1200, 1200),
        ],
      },
      {
        id: "website",
        title: "Website Design and Development",
        intro:
          "We built the website as a small set of reusable parts, so adding a new page later is a writing job, not a design job.",
        steps: [
          {
            title: "Planning the story",
            text: "We wrote one description of the product and its proof once, and reused it everywhere. This removed the mixed messages between pages.",
            deliverables: ["Product story", "Proof points"],
          },
          {
            title: "Planning the pages",
            text: "We went page by page and decided what to keep, join, rewrite or remove. The new site map puts the product, examples and prices one click apart.",
            deliverables: ["Page list", "Site map"],
          },
          {
            title: "Designing the pages",
            text: "Five page layouts cover all twelve pages: home, product, examples, prices and comparison. Each is made from the same building blocks.",
            deliverables: ["Five page layouts", "Building blocks"],
          },
          {
            title: "Building the website",
            text: "We built the blocks once, tested them on every screen size and used them to put together all twelve pages. The text lives in simple files that the team can edit.",
            deliverables: ["Twelve pages", "Editable text"],
          },
          {
            title: "Testing everything",
            text: "We checked every page for broken links, page titles and layout on phones and computers. Old web addresses now point to the new pages, so nothing is lost.",
            deliverables: ["Page checks", "Old address map"],
          },
          {
            title: "Going live and handing over",
            text: "We launched the website and showed the team how to add a page, change a section and publish it, with a short video they can come back to.",
            deliverables: ["Live website", "Files and logins", "How-to video"],
          },
        ],
        outcome:
          "The new website is easier to grow than the old one was to maintain: a new example page is now an afternoon of writing.",
        figures: [photo("brightloop-analytics", "web", ID.code, "Laptop on a white desk showing code in an editor", 1600, 900)],
      },
    ],
    results: [
      "Twelve pages now share five layouts, so the website stays consistent as it grows",
      "The product is described once and reused, which ended the mixed messages",
      "Old web addresses lead to the new pages, so existing links and search results still work",
      "The marketing team can add a page without waiting for a developer",
    ],
    team: ["1 Project lead", "1 Writer", "1 Brand designer", "1 Website designer", "2 Web developers", "1 Tester"],
    tools: ["Figma (design)", "Next.js (website)", "Vercel (hosting)"],
    images: {
      hero: photo("brightloop-analytics", "hero", ID.desk, "Laptop and monitor on a bright desk in a quiet workspace", 1920, 1080),
      aboutTall: photo("brightloop-analytics", "about-tall", ID.cyclist, "A cyclist riding past a red-brick city hall under a blue sky", 980, 1180),
      aboutWide: photo("brightloop-analytics", "about-wide", ID.code, "Laptop on a white desk showing code in an editor", 1600, 1056),
      process: photo("brightloop-analytics", "process", ID.review, "Hands reviewing printed layouts and sticky notes around a laptop", 1600, 900),
    },
  },
  {
    slug: "parcelly-logistics",
    name: "Parcelly",
    sample: true,
    mark: { letter: "P", bg: "#ff7a59", fg: "#ffffff" },
    summary: "A playful brand and a website built exactly as designed, for a parcel tracking service.",
    title: "Bringing a parcel tracking brand to life, exactly as designed",
    lead: "A bold brand and a website built to match the approved design, for a service that helps shops track their deliveries",
    industry: "Delivery",
    services: ["Branding", "Website Design", "Website Development"],
    about: [
      "Parcelly is a sample delivery service that helps shops track and manage their parcels. We shaped the brand with the team, then built the website to match the approved design on every screen.",
      "This is the shape of work we often do with design agencies: approved designs go in, we build them exactly, share a link to review, make one round of changes and hand over files the client can use.",
    ],
    stats: [
      { value: "1:1", label: "Match between design and finished site" },
      { value: "3", label: "Screen sizes designed and built" },
    ],
    challenge:
      "The design was ambitious, with layered pictures, a scrolling product tour and several looks for each part. The team needed a website that matched it closely, stayed quick on phones and could be reviewed in one go.",
    processIntro:
      "We treated the design file as a promise. Before building, we listed every look and every screen size it needed, asked about the gaps and agreed the answers, so review time went on polish rather than fixes.",
    brand: {
      colors: [
        { name: "Coral", hex: "#ff7a59" },
        { name: "Cocoa", hex: "#2b1d1a" },
        { name: "Cream", hex: "#fff4ea" },
        { name: "Sage", hex: "#9fc8a0" },
      ],
      fonts: [
        { role: "Headings", name: "Fraunces" },
        { role: "Text", name: "DM Sans" },
      ],
    },
    phases: [
      {
        id: "branding",
        title: "Branding",
        intro:
          "Parcelly wanted to feel friendly and fast, not like a dull courier. We built the brand around parcels, movement and a bit of fun.",
        steps: [
          {
            title: "Learning how shops talk about delivery",
            text: "We listened to how shop owners describe their worries about late and lost parcels. Their words became the base for the brand's tone.",
            deliverables: ["Short brand summary", "Voice notes"],
          },
          {
            title: "Finding the look",
            text: "We tried a playful parcel-box idea, a speedy-arrow idea and a simple map-pin idea. The team picked the box, because everyone understood it instantly.",
            deliverables: ["Three ideas", "Chosen direction"],
          },
          {
            title: "Logo, colours and fonts",
            text: "A friendly box mark, warm coral with calm green, and a round headline font that feels confident but not stiff.",
            deliverables: ["Logo", "Colour set", "Font pair"],
          },
          {
            title: "Brand guide and pictures",
            text: "We made a set of simple parcel illustrations and a guide that shows how to use them, so every new page can look like Parcelly.",
            deliverables: ["Brand guide", "Illustration set"],
          },
        ],
        outcome:
          "Parcelly has a brand that feels friendly and fast, and a set of pictures the team can use anywhere.",
        figures: [
          photo("parcelly-logistics", "brand-a", ID.boxes, "Pink and green printed boxes stacked together", 1200, 1200),
          photo("parcelly-logistics", "brand-b", ID.billboard, "A large advertisement on the side of a city building", 1200, 1200),
        ],
      },
      {
        id: "website",
        title: "Website Design and Development",
        intro:
          "Here the goal was simple: the website should look exactly like the design and feel quick on an ordinary phone.",
        steps: [
          {
            title: "Planning the story",
            text: "We read the whole design file, then sent one list of questions about anything unclear, so there were no surprises later.",
            deliverables: ["Question list", "Agreed answers"],
          },
          {
            title: "Planning the pages",
            text: "We split the work into sections with a schedule, and agreed how each section should look on a phone, a tablet and a computer.",
            deliverables: ["Section schedule", "Screen size rules"],
          },
          {
            title: "Designing the details",
            text: "Where the design showed only two screen sizes, we agreed the in-between look with the team up front instead of guessing.",
            deliverables: ["Detail sheet"],
          },
          {
            title: "Building the website",
            text: "We built each section as the design showed it, with smooth movement and optimised pictures so scrolling stays light on phones.",
            deliverables: ["Finished website", "Optimised pictures"],
          },
          {
            title: "Checking it side by side",
            text: "We compared the live website with the design on every screen size, and wrote every small difference in one list that we fixed together.",
            deliverables: ["Checklist", "Fix list"],
          },
          {
            title: "Going live and handing over",
            text: "We launched the website and gave the team all the files with a short guide, so their own people can add pages later without us.",
            deliverables: ["Live website", "Files and logins", "Short guide"],
          },
        ],
        outcome:
          "The agency delivered a website that matches its design, with files the client can use and a build that stays quick on phones.",
        figures: [photo("parcelly-logistics", "web", ID.gallery, "Visitors walking among white statues in a gallery with blue walls", 1600, 900)],
      },
    ],
    results: [
      "The finished website was compared with the design on every screen size and matches it closely",
      "A shared style set means a change to the design becomes a change in one place",
      "Gentle movement keeps scrolling smooth on phones",
      "The agency handed its client files and a short guide, ready to use",
    ],
    team: ["1 Project lead", "1 Brand designer", "2 Web developers", "1 Tester"],
    tools: ["Figma (design)", "Next.js (website)", "Vercel (hosting)"],
    images: {
      hero: photo("parcelly-logistics", "hero", ID.boxes, "Pink and green printed boxes stacked together", 1920, 1080),
      aboutTall: photo("parcelly-logistics", "about-tall", ID.baker, "A baker in front of warmly lit wooden shelves of bread", 980, 1180),
      aboutWide: photo("parcelly-logistics", "about-wide", ID.billboard, "A large advertisement on the side of a city building", 1600, 1056),
      process: photo("parcelly-logistics", "process", ID.arcade, "Rows of arcade machines glowing with neon light", 1600, 900),
    },
  },
  {
    slug: "fieldnote-campaign",
    name: "Fieldnote",
    sample: true,
    mark: { letter: "F", bg: "#2bd4a0", fg: "#0d0c11" },
    summary: "A student-friendly brand and a launch page that finishes the story the ad started.",
    title: "A launch page that finishes the story the ad started",
    lead: "A fun brand and a launch page for a note-taking app's back-to-school campaign, built to match the ad",
    industry: "Education",
    services: ["Branding", "Website Design", "Website Development"],
    about: [
      "Fieldnote is a sample note-taking app for students. It stands in for campaign work: a page that exists because of an ad, and must carry the visitor from that first message to one decision.",
      "We gave the app a fresh look for the campaign, built the launch page around it, and later grew it into a small library of guides using the same pieces.",
    ],
    stats: [
      { value: "3", label: "Working days for the launch page" },
      { value: "1", label: "Action: start for free" },
    ],
    challenge:
      "People who click an ad already have a promise in mind, and every second spent on something else loses them. The page had to repeat the ad's message at once, prove it quickly and make the next step obvious, mostly on a phone.",
    processIntro:
      "We built from the ad backwards. The first screen repeats the ad's promise in the same words and colours, the next screens prove it, and the page ends with the one thing we want visitors to do.",
    brand: {
      colors: [
        { name: "Mint", hex: "#2bd4a0" },
        { name: "Ink", hex: "#0d0c11" },
        { name: "Chalk", hex: "#f4f7f5" },
        { name: "Sunny", hex: "#ffd166" },
      ],
      fonts: [
        { role: "Headings", name: "Poppins" },
        { role: "Text", name: "Nunito" },
      ],
    },
    phases: [
      {
        id: "branding",
        title: "Branding",
        intro:
          "Students tune out anything that looks like a school letter. The new brand is bright, quick to read and easy to share.",
        steps: [
          {
            title: "Understanding students",
            text: "We looked at how students take notes, what they share and which apps they love. This showed that the brand had to feel friendly and quick, never serious.",
            deliverables: ["Student notes", "Short brand summary"],
          },
          {
            title: "Finding the look",
            text: "We tried a handwritten feel, a bold sticker feel and a clean notebook feel. The team chose the notebook look with a pop of mint.",
            deliverables: ["Three ideas", "Chosen direction"],
          },
          {
            title: "Logo, colours and fonts",
            text: "A simple page-corner mark, mint with sunny yellow accents, and two round fonts that look good on a phone screen.",
            deliverables: ["Logo", "Colour set", "Font pair"],
          },
          {
            title: "Campaign pack",
            text: "We made a small pack of ad sizes and social posts in the same style, so the ad and the launch page feel like one thing.",
            deliverables: ["Brand guide", "Ad and post set"],
          },
        ],
        outcome:
          "The campaign has one clear look, from the first ad a student sees to the last button on the page.",
        figures: [
          photo("fieldnote-campaign", "brand-a", ID.barista, "A barista pouring milk into a latte", 1200, 1200),
          photo("fieldnote-campaign", "brand-b", ID.headphones, "Black wireless headphones lit in red and blue", 1200, 1200),
        ],
      },
      {
        id: "website",
        title: "Website Design and Development",
        intro:
          "The page launched fast with the campaign, then grew into a small library of guides that the team could run on its own.",
        steps: [
          {
            title: "Planning the story",
            text: "We read the ad, who it was shown to and its tone, and wrote down the one promise the first screen has to keep.",
            deliverables: ["Promise statement", "Audience notes"],
          },
          {
            title: "Planning the pages",
            text: "The first screen repeats the ad, the next two show the app in real use, and the last answers the two questions students ask most. Then comes one button.",
            deliverables: ["Section list", "Simple sketches"],
          },
          {
            title: "Designing the pages",
            text: "Most visitors come from social media on a phone, so we designed for the phone first with thumb-friendly buttons, then scaled up for computers.",
            deliverables: ["Phone designs", "Computer designs"],
          },
          {
            title: "Building the website",
            text: "We built the page from ready-made parts and tuned it to the design, which gave the team a working version to review within days.",
            deliverables: ["Finished page", "Signup form"],
          },
          {
            title: "Testing everything",
            text: "We tested the page on phones and computers, and checked that every signup reaches the team's list and can be counted for the campaign.",
            deliverables: ["Device checks", "Signup count"],
          },
          {
            title: "Going live and growing",
            text: "After launch we added a guides page and a reusable story layout, so the team can publish new guides without a developer.",
            deliverables: ["Live page", "Guides page", "Story layout"],
          },
        ],
        outcome:
          "One launch page became a small library, and every new season now starts from a ready layout instead of from scratch.",
        figures: [photo("fieldnote-campaign", "web", ID.ebike, "A rider on an electric bike on a seaside promenade under a wide blue sky", 1600, 900)],
      },
    ],
    results: [
      "The first screen repeats the ad's promise, so visitors land where they expect to",
      "One clear action makes the campaign easy to measure",
      "The same pieces grew into a guides library that the team runs by itself",
      "Each new season starts from a layout instead of a new project",
    ],
    team: ["1 Project lead", "1 Brand designer", "1 Website designer", "1 Web developer", "1 Tester"],
    tools: ["Figma (design)", "Next.js (website)", "Vercel (hosting)"],
    images: {
      hero: photo("fieldnote-campaign", "hero", ID.headphones, "Black wireless headphones lit in red and blue", 1920, 1080),
      aboutTall: photo("fieldnote-campaign", "about-tall", ID.barista, "A barista pouring milk into a latte", 980, 1180),
      aboutWide: photo("fieldnote-campaign", "about-wide", ID.typing, "Hands typing on a laptop keyboard", 1600, 1056),
      process: photo("fieldnote-campaign", "process", ID.wall, "Hand arranging printed screen layouts on a planning wall", 1600, 900),
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** The other cases, in list order, wrapping round so a page always shows the next ones. */
export function getOtherProjects(slug: string, count = 2): Project[] {
  const i = projects.findIndex((p) => p.slug === slug);
  if (i === -1) return projects.slice(0, count);
  return Array.from({ length: Math.min(count, projects.length - 1) }, (_, k) => projects[(i + 1 + k) % projects.length]);
}

/** Every photo of one project, for the moving strip. Cropped to equal tiles by CSS. */
export function getProjectStrip(project: Project): MediaItem[] {
  const { images, phases } = project;
  return [images.hero, images.aboutWide, images.process, images.aboutTall, ...phases.flatMap((p) => p.figures)];
}
