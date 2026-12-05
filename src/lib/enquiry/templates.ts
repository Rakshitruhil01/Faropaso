import { autoReplyContent as t } from "@/content/enquiry";
import type { EnquiryInput } from "./types";

export interface AutoReply {
  subject: string;
  text: string;
}

function firstName(name: string): string {
  return name.split(/\s+/)[0] || "there";
}

/**
 * Pure template for the acknowledgement email. Building it sends nothing: it is only
 * handed to a configured delivery adapter (see delivery.ts). Copy lives in src/content/enquiry.ts.
 */
export function buildAutoReply(enquiry: EnquiryInput, submissionId: string, supportEmail = ""): AutoReply {
  const ref = submissionId.slice(0, 8);
  const lines = [
    `${t.greeting} ${firstName(enquiry.name)},`,
    "",
    t.intro,
    "",
    t.nextHeading,
    ...t.steps.map((s, i) => `${i + 1}. ${s.title}: ${s.body}`),
    "",
    `${t.referenceLabel}: ${ref}`,
  ];
  if (supportEmail) lines.push("", `${t.contactLine} ${supportEmail}`);
  lines.push("", t.signoff);
  return { subject: t.subject, text: lines.join("\n") };
}
