# Asset manifest

Every asset the site needs, with where it goes and whether we may use it. Keep this in sync with `src/content/media.ts`. Nothing renders in production unless permission is `approved` and status is `received`.

Permission: `approved` / `pending` / `not-granted`. Status: `requested` / `received` / `placeholder` / `unverified` / `n/a`.

| key | supplied path / URL | intended placement | alt text | permission | status |
|---|---|---|---|---|---|
| `hero-screen` | (none) | Hero and featured work block, desktop screen of the featured build (1440x900) | PLACEHOLDER: desktop screen of the featured build. Replace with a description of what the screen shows | pending | placeholder |
| `hero-screen-mobile` | (none) | Hero and featured work block, mobile screen (390x844) | PLACEHOLDER: mobile screen of the featured build. Replace with a description of what the screen shows | pending | placeholder |
| `cadenceworks-reference` | (none; owner's cropped photo, playbook p.15, original requested) | Art-direction reference only. Never published | n/a (not published) | pending | requested |
| `logo-svg` | (none; text wordmark in use) | Header, footer, favicon | "Faropaso" (or empty alt if beside the text name) | pending | requested |
| `strongest-example` | (none) | Selected work block and `/work/[slug]`: live/staging URL, desktop and mobile screenshots or Figma export, exact contribution | Describe the visible screen once supplied | pending | requested |
| `strongest-example-contribution` | (none) | Case "role" line. Rakshit's exact contribution | n/a (text) | pending | requested |
| `walkthrough` | (none) | Optional 20-30 second user-controlled walkthrough on the case page. No autoplay | Caption or transcript required | pending | requested |
| `brand-colors` | (none) | Confirm or replace tokens in `src/styles/tokens.css` | n/a | pending | requested |
| `final-copy` | (none) | Hero, services, process, footer in `src/content/*` | n/a (text) | pending | requested |
| `enquiry-inbox` | (none) | Enquiry destination (server env) and approved fallback email in `site.contacts` | n/a | pending | requested |
| `booking-link` | (none) | `site.contacts.bookingUrl`; render only when confirmed | n/a | pending | requested |
| `team-photos` | (none) | Process and people block: Rakshit and Somdev | Name and role, e.g. "Rakshit Ruhil, builds and reviews briefs" | pending | requested |
| `social-image` | (none) | Open Graph / social card, 1200x630. Flagged in `src/lib/seo`: not emitted until approved | Faropaso: SaaS landing pages and product websites | pending | requested |
| `candidate-intelliax-landing` | (none) | Possible work example: Intelliax landing page | Describe once supplied | pending | unverified |
| `candidate-real-estate-landing` | (none) | Possible work example: real-estate landing page | Describe once supplied | pending | unverified |
| `candidate-gyansetu-ai` | (none) | Possible work example: GyanSetu AI | Describe once supplied | pending | unverified |
| `candidate-apna-vaidya` | (none) | Possible work example: Apna Vaidya. Remove patient data from any screenshot | Describe once supplied | pending | unverified |
| `candidate-school-erp` | (none) | Possible work example: School ERP. Remove student data from any screenshot | Describe once supplied | pending | unverified |

## Candidate vetting (before any candidate becomes a case)
- Confirm Rakshit's role and exactly what he built (a website implementation, not just a product).
- Confirm publication rights; for agency work, who owns credit.
- Product scale alone is not evidence of a website outcome.
- Strip personal, student, patient and confidential data from screenshots.
- If nothing is publishable, a clearly labeled self-initiated demo with sample data is acceptable.
- Never invent clients, testimonials, metrics or logos.

## Open owner questions
1. CadenceWorks original photo or page-15 crop.
2. Preferred logo (SVG).
3. Strongest website example: URL, screenshots, contribution, permission to show publicly.
4. Walkthrough, brand colors, final copy.
5. Enquiry inbox and booking link.
6. Team photos.
7. Which service scope and price may appear publicly.
8. Is faropaso.com owned? Canonical URLs and the sitemap stay off until confirmed.
9. Approval of a social image.
