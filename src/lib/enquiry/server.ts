/**
 * SERVER ONLY. Never import from a client component.
 * Destination, abuse limiting, dedupe. Secrets are read from process.env here only.
 *
 * Modes:
 *  - "test": preview (NEXT_PUBLIC_DEPLOY_ENV !== "production"). Appends a JSON line to a
 *    local file (ENQUIRY_TEST_LOG, default .data/enquiries.test.jsonl). Labeled as a test
 *    destination in the UI. NOT durable on serverless hosts (read-only/ephemeral disk);
 *    if the write fails the enquiry is rejected, never falsely acknowledged.
 *  - "live": production with ENQUIRY_RECIPIENT and ENQUIRY_PROVIDER_KEY set AND a delivery
 *    adapter wired in deliverLive(). No provider is wired yet, so live is "blocked".
 *  - "blocked": production without a working destination. The form is not shown.
 */
import { promises as fs } from "node:fs";
import path from "node:path";
import { defaultEnquiryOwner, defaultNextAction } from "@/content/enquiry";
import { site } from "@/content";
import { resolveLiveAdapter, sendWebhookAlert } from "./delivery";
import { buildAutoReply } from "./templates";
import type { EnquiryAttribution, EnquiryInput } from "./types";

export type DestinationMode = "test" | "live" | "blocked";
export interface DestinationStatus {
  mode: DestinationMode;
  /** Short non-secret reason, safe for README/logs. */
  reason: string;
}

export function getDestinationStatus(): DestinationStatus {
  if (process.env.NEXT_PUBLIC_DEPLOY_ENV !== "production") {
    return { mode: "test", reason: "Preview: writing to the labeled test destination." };
  }
  if (!process.env.ENQUIRY_PROVIDER) {
    return { mode: "blocked", reason: "ENQUIRY_PROVIDER is empty in production (set resend or postmark)." };
  }
  if (!process.env.ENQUIRY_RECIPIENT) {
    return { mode: "blocked", reason: "ENQUIRY_RECIPIENT is empty in production." };
  }
  if (!process.env.ENQUIRY_FROM) {
    return { mode: "blocked", reason: "ENQUIRY_FROM is empty in production." };
  }
  if (!process.env.ENQUIRY_PROVIDER_KEY) {
    return { mode: "blocked", reason: "ENQUIRY_PROVIDER_KEY is empty in production." };
  }
  if (!resolveLiveAdapter()) {
    return { mode: "blocked", reason: "Unsupported ENQUIRY_PROVIDER (expected resend or postmark)." };
  }
  return { mode: "live", reason: "Live destination configured." };
}

export interface EnquiryRecord {
  submissionId: string;
  receivedAt: string;
  destination: "test" | "live";
  /** Intended recipient label for audit (test recipient or live recipient). */
  recipient: string;
  owner: string;
  nextAction: string;
  serviceInterest: string;
  attribution: EnquiryAttribution;
  enquiry: EnquiryInput;
}

export function buildRecord(
  submissionId: string,
  enquiry: EnquiryInput,
  attribution: EnquiryAttribution,
  mode: "test" | "live",
): EnquiryRecord {
  return {
    submissionId,
    receivedAt: new Date().toISOString(),
    destination: mode,
    recipient:
      mode === "live"
        ? process.env.ENQUIRY_RECIPIENT ?? ""
        : process.env.ENQUIRY_TEST_RECIPIENT || "test-log",
    owner: process.env.ENQUIRY_OWNER || defaultEnquiryOwner(),
    nextAction: defaultNextAction,
    serviceInterest: enquiry.projectType || "unspecified",
    attribution,
    enquiry,
  };
}

function testLogPath(): string {
  return path.resolve(process.cwd(), process.env.ENQUIRY_TEST_LOG || ".data/enquiries.test.jsonl");
}

const seenTestIds = new Set<string>();
let seenTestFile = "";
let seenTestLoaded = false;

async function alreadyRecorded(file: string, id: string): Promise<boolean> {
  if (!seenTestLoaded || seenTestFile !== file) {
    seenTestIds.clear();
    seenTestFile = file;
    seenTestLoaded = true;
    try {
      const text = await fs.readFile(file, "utf8");
      for (const match of text.matchAll(/"submissionId":"([^"]+)"/g)) {
        seenTestIds.add(match[1]);
      }
    } catch {
      /* file does not exist yet */
    }
  }
  return seenTestIds.has(id);
}

async function deliverTest(record: EnquiryRecord): Promise<void> {
  const file = testLogPath();
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.appendFile(file, JSON.stringify(record) + "\n", "utf8");
  seenTestIds.add(record.submissionId);
}

async function deliverLive(record: EnquiryRecord): Promise<void> {
  const adapter = resolveLiveAdapter();
  if (!adapter) throw new Error("No live delivery adapter configured");
  await adapter.deliver(record);
  if (adapter.sendAutoReply) {
    const supportEmail = site.contacts.emailApproved ? site.contacts.email : "";
    try {
      await adapter.sendAutoReply(record, buildAutoReply(record.enquiry, record.submissionId, supportEmail));
    } catch (err) {
      console.error("[enquiry] auto-reply failed", record.submissionId, err instanceof Error ? err.message : "unknown");
    }
  }
}

const inflight = new Map<string, Promise<"created" | "duplicate">>();

/** Resolves only after the destination accepted. Throws otherwise. Idempotent by submissionId. */
export function submitEnquiry(record: EnquiryRecord): Promise<"created" | "duplicate"> {
  const existing = inflight.get(record.submissionId);
  if (existing) return existing.then(() => "duplicate" as const);
  const run = (async () => {
    if (record.destination === "test") {
      if (await alreadyRecorded(testLogPath(), record.submissionId)) return "duplicate" as const;
      await deliverTest(record);
    } else {
      await deliverLive(record);
    }
    try {
      await sendWebhookAlert(record);
    } catch (err) {
      console.error("[enquiry] webhook alert failed", record.submissionId, err instanceof Error ? err.message : "unknown");
    }
    return "created" as const;
  })();
  inflight.set(record.submissionId, run);
  // Keep successful ids briefly to absorb quick retries; drop failures so retry can proceed.
  run.then(
    () => setTimeout(() => inflight.delete(record.submissionId), 10 * 60_000).unref?.(),
    () => inflight.delete(record.submissionId),
  );
  return run;
}

// Simple per-instance sliding-window rate limit. On serverless this is best-effort only.
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60_000;
const MAX_HITS = 5;

export function rateLimited(key: string, now = Date.now()): boolean {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_HITS) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
  return false;
}
