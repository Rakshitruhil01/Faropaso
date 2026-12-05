/**
 * FAQ content. Every answer is drawn from Faropaso-Cursor-Brief.md. No prices, no guarantees.
 * Answers are plain text (no markup) so the same strings feed the page and JSON-LD (task 018).
 */

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqCopy = {
  id: "faq",
  eyebrow: "FAQ",
  title: "Questions buyers ask first.",
  intro: "Short answers about scope, timing and how we work. If yours is missing, put it in your brief.",
};

export const faqItems: FaqItem[] = [
  {
    id: "what-we-build",
    question: "What do you build?",
    answer:
      "Two things: focused landing pages and connected multi-page launch websites. We turn approved Figma files or clear briefs into fast, responsive pages. We do not build authenticated dashboards, MVPs, mobile apps or automations.",
  },
  {
    id: "what-to-bring",
    question: "What should I have ready before I enquire?",
    answer:
      "Ideally an approved Figma design, final copy, one reviewer and a launch date. A Figma link is optional: a rough brief is fine, and you can tell us what you are launching.",
  },
  {
    id: "no-design",
    question: "What if I do not have a finished design yet?",
    answer:
      "Send the enquiry anyway. Enquiries without a finished design go to discovery, where we work out the scope with you before any build starts.",
  },
  {
    id: "first-engagement",
    question: "What does a first engagement cover?",
    answer:
      "One responsive page with up to six agreed sections, one form to one existing destination, one agreed analytics event with access, one consolidated round of revisions, deployment to a supported host and a handover recording.",
  },
  {
    id: "how-long",
    question: "How long does it take?",
    answer:
      "Typically five working days after all inputs arrive, plus two business days for your review. We confirm the timing after reviewing your design. This is a typical estimate, not a guarantee.",
  },
  {
    id: "cost",
    question: "How much does it cost?",
    answer:
      "We do not publish prices on this site. After you send your brief we review the scope and reply with the next step. Extra pages, copy or design discovery, custom motion, a CMS and ongoing care are quoted separately.",
  },
  {
    id: "estimate-factors",
    question: "What changes the estimate?",
    answer:
      "Page inventory, reusable templates, content readiness, CMS or editor needs, forms, integrations, migration and who owns the launch. The scope estimator on this site lets you list these before you write to us.",
  },
  {
    id: "who-works-with-me",
    question: "Who will I work with?",
    answer:
      "A senior-led studio with direct accountability. Your brief is reviewed, scoped, built and tested directly by the engineers shipping your page — no middle layers or junior handoffs.",
  },
  {
    id: "after-enquiry",
    question: "What happens after I send an enquiry?",
    answer:
      "We review the scope and reply with the next step. You do not need a call to start: a written brief is enough.",
  },
  {
    id: "feedback-handover",
    question: "How do feedback and handover work?",
    answer:
      "You review a responsive staging build with one named reviewer and send one consolidated round of feedback. After deployment you receive the source, access and a handover recording.",
  },
  {
    id: "agencies",
    question: "Do you work with design agencies?",
    answer:
      "Yes. Agency partners need staging, predictable feedback, editable source and a clean handoff, and we plan the work around those. Attribution and white-label arrangements are confirmed per agreement.",
  },
];

/** schema.org FAQPage object for task 018. Render with JSON.stringify inside a script tag. */
export function faqJsonLd(items: FaqItem[] = faqItems) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
