import { NextResponse } from "next/server";
import {
  cleanAttribution,
  isValidSubmissionId,
  validateEnquiry,
} from "@/lib/enquiry";
import { getTurnstileSiteKey, isTurnstileEnabled, issueFormToken, verifyFormToken, verifyTurnstile } from "@/lib/enquiry/bot-guard";
import { buildRecord, getDestinationStatus, rateLimited, submitEnquiry } from "@/lib/enquiry/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY = 16_000;
const NO_STORE = { "Cache-Control": "no-store" };

export async function GET() {
  return NextResponse.json(
    {
      token: issueFormToken(),
      turnstileSiteKey: isTurnstileEnabled() ? getTurnstileSiteKey() : "",
    },
    { status: 200, headers: NO_STORE },
  );
}

function clientKey(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return fwd || req.headers.get("x-real-ip") || "unknown";
}

function done(wantsRedirect: boolean, req: Request, flag: string, body: object, status: number) {
  if (wantsRedirect) {
    return NextResponse.redirect(new URL(`/?enquiry=${flag}#brief`, req.url), { status: 303, headers: NO_STORE });
  }
  return NextResponse.json(body, { status, headers: NO_STORE });
}

export async function POST(req: Request) {
  const contentType = req.headers.get("content-type") ?? "";
  const isForm = contentType.includes("application/x-www-form-urlencoded");
  const isJson = contentType.includes("application/json");
  if (!isForm && !isJson) return NextResponse.json({ ok: false, error: "unsupported" }, { status: 415, headers: NO_STORE });

  const origin = req.headers.get("origin");
  if (origin && new URL(origin).host !== new URL(req.url).host) {
    return NextResponse.json({ ok: false, error: "forbidden" }, { status: 403, headers: NO_STORE });
  }

  const status = getDestinationStatus();
  if (status.mode === "blocked") {
    console.error(`[enquiry] LAUNCH BLOCKED: ${status.reason}`);
    return done(isForm, req, "unavailable", { ok: false, error: "unavailable" }, 503);
  }

  if (rateLimited(clientKey(req))) {
    return done(isForm, req, "limited", { ok: false, error: "rate_limited" }, 429);
  }

  let raw: Record<string, unknown> = {};
  try {
    const text = await req.text();
    if (text.length > MAX_BODY) return NextResponse.json({ ok: false, error: "too_large" }, { status: 413, headers: NO_STORE });
    raw = isForm ? Object.fromEntries(new URLSearchParams(text)) : JSON.parse(text);
  } catch {
    return done(isForm, req, "invalid", { ok: false, error: "invalid" }, 400);
  }
  if (!raw || typeof raw !== "object") return done(isForm, req, "invalid", { ok: false, error: "invalid" }, 400);

  // Honeypot: real people never see or fill this. Pretend success, record nothing.
  if (typeof raw.contactPreference === "string" && raw.contactPreference.trim() !== "") {
    return done(isForm, req, "sent", { ok: true, id: "ignored" }, 200);
  }

  // Bot protection: signed form token on JS submissions + optional Cloudflare Turnstile.
  if (isJson) {
    const check = verifyFormToken(raw.formToken);
    if (!check.ok) {
      return NextResponse.json({ ok: false, error: "invalid_token", reason: check.reason }, { status: 403, headers: NO_STORE });
    }
  }
  if (isTurnstileEnabled()) {
    const tsToken = raw.turnstileToken ?? raw["cf-turnstile-response"];
    const passed = await verifyTurnstile(tsToken, clientKey(req));
    if (!passed) {
      return done(isForm, req, "failed", { ok: false, error: "captcha_failed" }, 403);
    }
  }

  const result = validateEnquiry(raw);
  if (!result.ok) {
    return done(isForm, req, "invalid", { ok: false, error: "validation", fieldErrors: result.errors }, 422);
  }

  const submissionId = isValidSubmissionId(raw.submissionId) ? raw.submissionId : crypto.randomUUID();
  const attribution = cleanAttribution(isForm ? {} : raw.attribution);
  const record = buildRecord(submissionId, result.value, attribution, status.mode);

  try {
    const outcome = await submitEnquiry(record);
    return done(isForm, req, "sent", { ok: true, id: submissionId, duplicate: outcome === "duplicate" }, 200);
  } catch (err) {
    // Log the failure reason only, never the enquiry content.
    console.error("[enquiry] destination rejected submission", submissionId, err instanceof Error ? err.message : "unknown");
    return done(isForm, req, "failed", { ok: false, error: "destination_failed" }, 502);
  }
}
