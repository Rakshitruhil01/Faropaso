/**
 * SERVER ONLY. Env-driven email delivery (Resend or Postmark) and Slack/Discord webhook alerts.
 * Until ENQUIRY_PROVIDER, ENQUIRY_PROVIDER_KEY, ENQUIRY_RECIPIENT and ENQUIRY_FROM are set,
 * resolveLiveAdapter() returns null and production stays safely "blocked".
 */
import type { AutoReply } from "./templates";
import type { EnquiryRecord } from "./server";

export type DeliveryErrorCode = "config" | "network" | "provider";

export class EnquiryDeliveryError extends Error {
  readonly code: DeliveryErrorCode;
  readonly status?: number;
  constructor(code: DeliveryErrorCode, message: string, status?: number) {
    super(message);
    this.name = "EnquiryDeliveryError";
    this.code = code;
    this.status = status;
  }
}

export interface LiveDeliveryAdapter {
  /** Deliver the enquiry to the team inbox. Resolve only after the provider accepted it. */
  deliver(record: EnquiryRecord): Promise<void>;
  /** Optional: send the auto-reply to record.enquiry.email. Failure must not fail the enquiry. */
  sendAutoReply?(record: EnquiryRecord, reply: AutoReply): Promise<void>;
}

const TIMEOUT_MS = 10_000;

function formatEnquiryEmail(record: EnquiryRecord): { subject: string; text: string } {
  const { enquiry, attribution } = record;
  const ref = record.submissionId.slice(0, 8);
  const lines = [
    `Reference: ${ref}`,
    `Owner: ${record.owner}`,
    `Service: ${record.serviceInterest}`,
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    enquiry.phone ? `Phone: ${enquiry.phone}` : "",
    enquiry.budget ? `Budget: ${enquiry.budget}` : "",
    enquiry.deadline ? `Deadline: ${enquiry.deadline}` : "",
    enquiry.reference ? `Reference link: ${enquiry.reference}` : "",
    "",
    "Message:",
    enquiry.message,
    enquiry.scope ? `\nScope summary:\n${enquiry.scope}` : "",
    attribution.utmSource || attribution.referrer
      ? `\nAttribution: source=${attribution.utmSource || "-"} medium=${attribution.utmMedium || "-"} campaign=${attribution.utmCampaign || "-"} referrer=${attribution.referrer || "-"}`
      : "",
  ].filter((line, i, arr) => line !== "" || (i > 0 && arr[i - 1] !== ""));

  return {
    subject: `[Faropaso Brief ${ref}] ${enquiry.name} (${record.serviceInterest})`,
    text: lines.join("\n"),
  };
}

async function postJson(url: string, headers: Record<string, string>, payload: object, provider: string): Promise<void> {
  let res: Response;
  try {
    res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...headers },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch {
    throw new EnquiryDeliveryError("network", `${provider} request failed or timed out`);
  }
  if (!res.ok) {
    throw new EnquiryDeliveryError("provider", `${provider} rejected request (${res.status})`, res.status);
  }
}

function createResendAdapter(apiKey: string, from: string, to: string): LiveDeliveryAdapter {
  const auth = { Authorization: `Bearer ${apiKey}` };
  return {
    async deliver(record) {
      const email = formatEnquiryEmail(record);
      await postJson(
        "https://api.resend.com/emails",
        auth,
        { from, to: [to], reply_to: record.enquiry.email, subject: email.subject, text: email.text },
        "resend",
      );
    },
    async sendAutoReply(record, reply) {
      await postJson(
        "https://api.resend.com/emails",
        auth,
        { from, to: [record.enquiry.email], subject: reply.subject, text: reply.text },
        "resend",
      );
    },
  };
}

function createPostmarkAdapter(apiKey: string, from: string, to: string): LiveDeliveryAdapter {
  const auth = { "X-Postmark-Server-Token": apiKey, Accept: "application/json" };
  return {
    async deliver(record) {
      const email = formatEnquiryEmail(record);
      await postJson(
        "https://api.postmarkapp.com/email",
        auth,
        { From: from, To: to, ReplyTo: record.enquiry.email, Subject: email.subject, TextBody: email.text },
        "postmark",
      );
    },
    async sendAutoReply(record, reply) {
      await postJson(
        "https://api.postmarkapp.com/email",
        auth,
        { From: from, To: record.enquiry.email, Subject: reply.subject, TextBody: reply.text },
        "postmark",
      );
    },
  };
}

export function resolveLiveAdapter(): LiveDeliveryAdapter | null {
  const provider = (process.env.ENQUIRY_PROVIDER ?? "").trim().toLowerCase();
  const apiKey = (process.env.ENQUIRY_PROVIDER_KEY ?? "").trim();
  const recipient = (process.env.ENQUIRY_RECIPIENT ?? "").trim();
  const from = (process.env.ENQUIRY_FROM ?? "").trim();
  if (!apiKey || !recipient || !from) return null;
  if (provider === "resend") return createResendAdapter(apiKey, from, recipient);
  if (provider === "postmark") return createPostmarkAdapter(apiKey, from, recipient);
  return null;
}

/** Optional Slack or Discord webhook alert. Best-effort; never throws past caller when guarded. */
export async function sendWebhookAlert(record: EnquiryRecord): Promise<void> {
  const url = (process.env.ENQUIRY_WEBHOOK_URL ?? "").trim();
  if (!url) return;
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    throw new EnquiryDeliveryError("config", "ENQUIRY_WEBHOOK_URL is not a valid URL");
  }
  if (parsed.protocol !== "https:") {
    throw new EnquiryDeliveryError("config", "ENQUIRY_WEBHOOK_URL must use https");
  }

  const ref = record.submissionId.slice(0, 8);
  const summary = [
    `New Faropaso enquiry (${record.destination}) • Ref ${ref}`,
    `Service: ${record.serviceInterest} • Owner: ${record.owner}`,
    record.enquiry.deadline ? `Deadline: ${record.enquiry.deadline}` : "",
    record.enquiry.reference ? "Includes reference link" : "",
    record.enquiry.scope ? "Includes estimator scope" : "",
  ]
    .filter(Boolean)
    .join("\n");

  const isDiscord = /discord(?:app)?\.com\/api\/webhooks\//i.test(url);
  await postJson(url, {}, isDiscord ? { content: summary } : { text: summary }, "webhook");
}
