/** The eight public services shown on /services. Images are stand-ins in /public/services; swap the files, keep the names. */
export interface Offer {
  id: string;
  title: string;
  /** What a buyer might say. Short, in their words. */
  request: string;
  /** What FAROPASO delivers, in one line. */
  delivers: string;
  /** Three scannable things you get. */
  points: [string, string, string];
  image: string;
  alt: string;
  /** Existing detail page, if there is one. */
  detail?: string;
  /** Pre-selects the enquiry form. */
  type: "agency-implementation" | "founder-launch";
  cta: string;
}

export const offers: Offer[] = [
  {
    id: "launch-pages",
    title: "Product Launch Landing Pages",
    request: "Our tool launches next month. We need a page for early access.",
    delivers: "One page that explains the product, shows it in use and collects waitlist signups.",
    points: ["Product story", "Product in use", "Waitlist signup"],
    image: "/services/launch.jpg",
    alt: "A laptop showing product analytics on a desk",
    detail: "/services/saas-landing-pages",
    type: "founder-launch",
    cta: "Launch your page",
  },
  {
    id: "campaign-pages",
    title: "Campaign Landing Pages",
    request: "We run ads for a webinar, but our homepage talks about everything.",
    delivers: "A page built for the ad or invite that brought the visitor, ending in one registration action.",
    points: ["Matches the ad", "One message", "One action"],
    image: "/services/campaign.jpg",
    alt: "A marketing dashboard with campaign results",
    type: "founder-launch",
    cta: "Build my campaign page",
  },
  {
    id: "marketing-websites",
    title: "SaaS Marketing Websites",
    request: "Prospects keep asking what we do, what it costs and if it fits.",
    delivers: "A connected public site: Home, Product, Use Cases, Pricing and Demo, as scoped. New sites and redesigns.",
    points: ["Home and Product", "Use Cases and Pricing", "Demo page"],
    image: "/services/saas.jpg",
    alt: "Website code on a laptop screen",
    detail: "/services/saas-product-websites",
    type: "founder-launch",
    cta: "Plan my website",
  },
  {
    id: "redesign",
    title: "Website Redesign & Development",
    request: "We started with a waitlist. Now we sell to companies, but the site tells our old story.",
    delivers: "We review your pages, keep what works, reorganise the content and rebuild the agreed pages.",
    points: ["Page review", "Fresh structure", "Rebuilt pages"],
    image: "/services/redesign.jpg",
    alt: "Design sketches and layouts on a table",
    type: "founder-launch",
    cta: "Refresh my site",
  },
  {
    id: "figma-to-code",
    title: "Figma-to-Code Development",
    request: "Our agency designed six pages. We need them built before launch.",
    delivers: "Approved designs become responsive pages, with a staging link to review and editable source.",
    points: ["Pixel-true pages", "Mobile included", "Staging link"],
    image: "/services/figma.jpg",
    alt: "A designer working on interface screens",
    type: "agency-implementation",
    cta: "Send my designs",
  },
  {
    id: "pricing-comparison",
    title: "Pricing, Comparison & Use-Case Pages",
    request: "Our site is fine, but buyers comparing us with a rival find nothing useful.",
    delivers: "Focused pages added to your site: pricing to choose a plan, comparison to weigh options, use cases to fit a team.",
    points: ["Pricing page", "Comparison page", "Use-case page"],
    image: "/services/pricing.jpg",
    alt: "Charts and numbers on a table for comparing options",
    type: "founder-launch",
    cta: "Add these pages",
  },
  {
    id: "resource-hubs",
    title: "Resource Hubs & Case Study Libraries",
    request: "Every customer story needs engineering to build its page.",
    delivers: "A library page, a reusable story template and an editing workflow your marketers can run.",
    points: ["Library page", "Story template", "Easy editing"],
    image: "/services/hub.jpg",
    alt: "A team collaborating around a table",
    type: "founder-launch",
    cta: "Set up my hub",
  },
  {
    id: "support",
    title: "Ongoing Website Support",
    request: "Can you also ship next month’s campaign page and update pricing?",
    delivers: "An agreed amount of page builds and updates after launch, with clear requests and priorities.",
    points: ["Agreed scope", "Clear priorities", "Page updates"],
    image: "/services/support.jpg",
    alt: "A person working on a laptop in a bright office",
    type: "founder-launch",
    cta: "Keep us on call",
  },
];
