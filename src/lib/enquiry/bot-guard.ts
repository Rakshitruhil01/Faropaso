/**
 * SERVER ONLY. Bot protection for /api/enquiry:
 * 1. Stateless HMAC-SHA256 signed form token (enforces signature, min dwell time, and expiry).
 * 2. Optional Cloudflare Turnstile verification when TURNSTILE_SECRET_KEY is configured.
 */
import crypto from "node:crypto";

const MIN_DWELL_MS = 1_500;
const MAX_AGE_MS = 2 * 60 * 60 * 1_000;
const FALLBACK_SECRET = crypto.randomBytes(32).toString("hex");

function tokenSecret(): string {
  return (process.env.ENQUIRY_TOKEN_SECRET ?? "").trim() || FALLBACK_SECRET;
}

function sign(payload: string): string {
  return crypto.createHmac("sha256", tokenSecret()).update(payload).digest("base64url");
}

export function issueFormToken(now = Date.now()): string {
  const nonce = crypto.randomBytes(12).toString("base64url");
  const payload = `${now}.${nonce}`;
  return `${payload}.${sign(payload)}`;
}

export function verifyFormToken(token: unknown, now = Date.now()): { ok: true } | { ok: false; reason: string } {
  if (typeof token !== "string" || token.length < 20 || token.length > 200) {
    return { ok: false, reason: "missing_or_malformed" };
  }
  const parts = token.split(".");
  if (parts.length !== 3) return { ok: false, reason: "malformed" };
  const [tsRaw, nonce, sig] = parts;
  const ts = Number(tsRaw);
  if (!Number.isFinite(ts) || !nonce || !sig) return { ok: false, reason: "malformed" };

  const expected = sign(`${tsRaw}.${nonce}`);
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return { ok: false, reason: "invalid_signature" };
  }
  const age = now - ts;
  if (age < MIN_DWELL_MS) return { ok: false, reason: "submitted_too_fast" };
  if (age > MAX_AGE_MS) return { ok: false, reason: "expired" };
  return { ok: true };
}

export function getTurnstileSiteKey(): string {
  return (process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "").trim();
}

export function isTurnstileEnabled(): boolean {
  return Boolean((process.env.TURNSTILE_SECRET_KEY ?? "").trim() && getTurnstileSiteKey());
}

export async function verifyTurnstile(token: unknown, remoteIp?: string): Promise<boolean> {
  const secret = (process.env.TURNSTILE_SECRET_KEY ?? "").trim();
  if (!secret) return true;
  if (typeof token !== "string" || token.trim().length < 10) return false;

  const body = new URLSearchParams({ secret, response: token.trim() });
  if (remoteIp && remoteIp !== "unknown") body.set("remoteip", remoteIp);

  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
      signal: AbortSignal.timeout(8_000),
    });
    if (!res.ok) return false;
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}
