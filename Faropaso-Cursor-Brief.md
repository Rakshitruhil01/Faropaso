# Faropaso: website brief
Owner: Rakshit Ruhil · updated 2 December 2026

## What we are building
Faropaso's own agency website. It should look like a calm, professional studio site and lead visitors to a written enquiry.

## What Faropaso does
Two services only:
- **SaaS landing pages:** one audience, one launch or campaign, one main action.
- **SaaS product marketing websites:** connected home, product and supporting pages built on reusable templates.

Dashboards, MVPs, mobile apps, AI tools and general contracting are out of scope.

## Who it is for
- **SaaS founders and lean product teams** who need a clear product story and a working signup or demo path.
- **Design and branding agencies** with approved Figma files who need a reliable build partner: staging, predictable feedback, editable source and a clean handoff.

Write plain international English (audiences in the US, UK, Canada and UAE).

## Team
- **Rakshit:** scope, estimates, building, QA and delivery.
- **Somdev:** first contact, discovery, communication and follow-up.

## Look and feel
- Warm cream background, dark ink text and one warm accent for actions and focus.
- Large, confident headline with a short supporting line. Generous spacing and a steady section rhythm.
- Real project screens or clean code-drawn demo screens carry the visual detail.
- One primary CTA ("Discuss your launch") that goes to the enquiry form. Don't repeat it in every section.
- Light and dark mode. Readable at 360px and at 200% zoom. Respect reduced motion.

## Homepage structure
Hero → Selected work → Services → Process and team → FAQ → Enquiry.
Extra pages: `/services/[slug]`, `/work/[slug]`, `/process`, `/about`, `/faq`, privacy and terms.

## Placeholders (allowed for now)
- Stock photos and video (Unsplash, Pexels) can fill visual gaps. Register each one in `src/content/media.ts` with alt text, credit and `permission: "temporary-stock"` so it is easy to swap later.
- Clearly labelled sample-data demos are fine.

## Hard rules
- No fake testimonials, client logos, awards, partnerships or invented metrics.
- Prices stay hidden until the owner approves them.
- Keep internal targets, commissions and finances out of public copy.
- Content (copy, services, work, media, contacts) lives in typed modules under `src/content/`, not scattered through JSX.

## Enquiry form
Required: name, email, short project description. Optional: company or Figma link, project type, deadline. Validate on the server, show inline errors, prevent duplicate submissions, and only confirm success once the enquiry is actually delivered.

## Still pending from the owner
- Enquiry inbox (destination for the form)
- Domain confirmation (faropaso.com) for canonical URLs and email
- Logo (plain text wordmark until supplied)
- Real project screenshots and permission to show them
- Approved public prices, if any

## Before going live
Run `npm run lint`, `npx tsc --noEmit` and `npm run build`. Check mobile and desktop, keyboard navigation and dark mode. Replace or remove all temporary stock media and get owner sign-off on copy, assets, domain and form destination.
