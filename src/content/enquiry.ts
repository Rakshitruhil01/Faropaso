/** Public, non-secret copy and options for the enquiry section. Edit copy here. */
import type { EnquiryType } from "@/lib/enquiry/types";

export const enquiryContent = {
  eyebrow: "Start your brief",
  heading: "Let’s talk",
  lead: "Name, email, and a few sentences. Anything else can wait.",
  requiredNote: "Required",
  submitNote: "We reply by email.",
  optional: "Optional",
  fallbackPending:
    "Enquiries are not open on this preview yet. The enquiry inbox is still being confirmed.",
  submit: "Send my brief",
  submitting: "Sending…",
  retry: "Try again",
  successTitle: "Welcome. We have your brief.",
  successBody:
    "Thanks for writing. We’ll read it and reply to the email you gave with the next step.",
  failure:
    "We couldn’t send your enquiry, so nothing was received. Your answers are still here. Please try again.",
  rateLimited: "Too many attempts from this connection. Please wait a few minutes and try again.",
  testNotice:
    "Preview only: enquiries go to a test destination (a local log), not to the team inbox.",
  fields: {
    name: { label: "Your name" },
    email: { label: "Reply email", hint: "We’ll only use this to reply to your enquiry." },
    message: { label: "Tell us about the project", hint: "A few sentences: what you’re launching and what you have ready." },
    reference: {
      label: "Company, website or Figma link (optional)",
      hint: "A company name, or a link starting with https:// (Figma or any website).",
    },
    scope: {
      label: "Scope summary (optional)",
      hint: "Filled in from the scope estimator if you used it. You can edit or clear it.",
    },
    projectType: { label: "Project type (optional)" },
    deadline: { label: "Target launch date (optional)" },
  },
  projectTypes: [
    { value: "agency-implementation", label: "I have a Figma design to build" },
    { value: "founder-launch", label: "I’m launching a new landing page or website" },
    { value: "not-sure", label: "Not sure yet" },
  ] as { value: EnquiryType; label: string }[],
  steps: [
    { title: "About you", hint: "Who should we reply to?" },
    { title: "Your project", hint: "A few sentences is enough." },
    { title: "Details", hint: "Optional. Add links and timing if you have them." },
  ],
  stepLabel: "Step",
  next: "Next step",
  back: "Back",
  more: "Add a link or a date",
  sendingStatus: "Sending your enquiry…",
  linkFigma: "Figma link recognised.",
  scopeFilled: "Scope summary added from the estimator.",
  success: {
    refLabel: "Reference",
    nextHeading: "What happens next",
    next: [
      { title: "We read your brief", body: "Someone on the team reads it in full and checks what you have ready." },
      { title: "We reply by email", body: "You get a reply at the address you gave, with questions or a proposed next step." },
      { title: "We agree the scope", body: "If it’s a fit, we confirm scope and timing with you before any work starts." },
    ],
    timingNote: "Reply times are not guaranteed. We will say if we are unable to take the project on.",
    fallbackHeading: "Haven’t heard back?",
    fallbackBody: "If you don’t get a reply, write to us directly and quote your reference.",
    copy: "Copy email address",
    copied: "Email address copied.",
    copyFailed: "Couldn’t copy. Select the address above instead.",
    workCta: "Explore our work",
    homeCta: "Visit the studio",
  },
  failureFallback: "You can also email us directly:",
} as const;

/** Auto-reply email copy. Not sent unless a delivery adapter is configured (src/lib/enquiry/delivery.ts). */
export const autoReplyContent = {
  subject: "We received your Faropaso enquiry",
  greeting: "Hi",
  intro: "Thanks for your brief. We have received it and will read it in full.",
  nextHeading: "What happens next",
  steps: enquiryContent.success.next,
  referenceLabel: "Your reference",
  contactLine: "If you need to add something, you can also write to us at",
  signoff: "The Faropaso team",
} as const;

/**
 * Internal enquiry owner by date (never rendered publicly). Rakshit covers
 * enquiries through 6 December 2026; Somdev from 7 December. Override with
 * the ENQUIRY_OWNER env var.
 */
export function defaultEnquiryOwner(now: Date = new Date()): string {
  const handover = Date.UTC(2026, 11, 7);
  return now.getTime() < handover ? "Rakshit" : "Somdev";
}
export const defaultNextAction = "Review brief and reply with next step";
