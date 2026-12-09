import { homeStock } from "./media";
import type { MediaItem } from "./types";

/**
 * Client testimonials for the home page.
 *
 * Brief rule: never invent testimonials. So `testimonials` holds REAL quotes only, and a quote is shown in
 * production only when `publicationApproved` is true (the person gave written permission to publish the
 * quote, name, role and photo). Until then the section is simply absent from the production build.
 *
 * While developing, an empty list falls back to `layoutPreview`: invented names, invented quotes and stock
 * portraits, so the section's design and motion can be reviewed with realistic content. It is labelled on
 * screen as a preview and can never reach production (see getVisibleTestimonials).
 */
export type TestimonialStatus = "draft" | "published";

export interface Testimonial {
  id: string;
  /** Exact words, one or two sentences. No edits without the client's say-so. */
  quote: string;
  name: string;
  role: string;
  company: string;
  /** The client's own approved portrait. Optional: without one the card shows initials. */
  photo?: MediaItem;
  status: TestimonialStatus;
  /** Written permission to publish this quote, name, role and photo. */
  publicationApproved: boolean;
}

/** Real client quotes. Add them here, and only when approved. */
export const testimonials: Testimonial[] = [];

/** Design review only: everything below is invented. Labelled on screen and excluded from production. */
const layoutPreview: Testimonial[] = [
  {
    id: "preview-1",
    quote:
      "We handed over a Figma file on Monday and reviewed a clean staging build the same week. One round of feedback, and the page went live without a single scramble.",
    name: "Elena Marsh",
    role: "Head of Marketing",
    company: "Lumen Analytics",
    photo: homeStock.people[0],
    status: "draft",
    publicationApproved: false,
  },
  {
    id: "preview-2",
    quote:
      "The scope was written down before anything was built, so there were no surprises. It is rare to work with a studio that says exactly what done looks like.",
    name: "Marcus Tan",
    role: "Founder",
    company: "Paperkite",
    photo: homeStock.people[1],
    status: "draft",
    publicationApproved: false,
  },
  {
    id: "preview-3",
    quote:
      "Handover was the part I worried about, and it was the easiest. Source, access and a recording, so our team can edit the page without calling anyone.",
    name: "Julien Moreau",
    role: "Product Lead",
    company: "Ordo Labs",
    photo: homeStock.people[2],
    status: "draft",
    publicationApproved: false,
  },
];

export interface VisibleTestimonials {
  items: Testimonial[];
  /** True when the items are layout placeholders, so the UI must say so. */
  preview: boolean;
}

/** Unapproved quotes must stay out of production pages, metadata and structured data. */
export function getVisibleTestimonials(isProduction: boolean): VisibleTestimonials {
  const approved = testimonials.filter((t) => t.status === "published" && t.publicationApproved);
  if (isProduction) return { items: approved, preview: false };
  if (testimonials.length > 0) return { items: testimonials, preview: false };
  return { items: layoutPreview, preview: true };
}
