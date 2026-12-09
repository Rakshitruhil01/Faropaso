import { BUDGET_VALUES, ENQUIRY_TYPES, LIMITS } from "./types";
import type { EnquiryAttribution, EnquiryInput, EnquiryType, FieldErrors } from "./types";

const CONTROL = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;

/** Same email rule the form and the API use, for the small email boxes that only carry an address to /talk. */
export function isValidEmail(v: string): boolean {
  const s = v.trim();
  return s.length > 0 && s.length <= LIMITS.email && EMAIL_RE.test(s);
}

/** Optional phone: digits with a leading + and common separators, 7 to 15 digits in total (E.164 length). */
export function isValidPhone(v: string): boolean {
  const s = v.trim();
  if (s.length > LIMITS.phone || !/^\+?[0-9][0-9 ()\-.]*$/.test(s)) return false;
  const digits = s.replace(/\D/g, "").length;
  return digits >= 7 && digits <= 15;
}

function str(v: unknown): string {
  return typeof v === "string" ? v.replace(CONTROL, "").trim() : "";
}

const UNSAFE_SCHEME = /^(javascript|data|vbscript|file|blob|about|mailto|tel|ftp|ftps|intent|chrome|view-source):/i;

/**
 * The reference field takes a company name or a link. Plain text is fine. Anything that
 * looks like a link must be https (Figma or any site), have a real host and no credentials.
 * Returns an error message or "".
 */
export function validateReference(ref: string): string {
  const v = ref.trim();
  if (!v) return "";
  const msg = "Enter a company name, or a link starting with https:// (a Figma or website link).";
  if (UNSAFE_SCHEME.test(v)) return msg;
  const hasScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(v);
  if (hasScheme) {
    let u: URL;
    try {
      u = new URL(v);
    } catch {
      return msg;
    }
    if (u.protocol !== "https:") return msg;
    if (u.username || u.password) return msg;
    if (!u.hostname.includes(".") || /\s/.test(v)) return msg;
  }
  return "";
}

export function isFigmaLink(ref: string): boolean {
  try {
    const u = new URL(ref.trim());
    return u.protocol === "https:" && /(^|\.)figma\.com$/i.test(u.hostname);
  } catch {
    return false;
  }
}

export type ValidationResult =
  | { ok: true; value: EnquiryInput }
  | { ok: false; errors: FieldErrors; value: EnquiryInput };

/** Pure shared validation (client and server). Never logs or transmits. */
export function validateEnquiry(raw: Record<string, unknown>): ValidationResult {
  const rawType = str(raw.projectType);
  const value: EnquiryInput = {
    name: str(raw.name),
    email: str(raw.email),
    message: typeof raw.message === "string" ? raw.message.replace(CONTROL, "").trim() : "",
    reference: str(raw.reference),
    projectType: (ENQUIRY_TYPES as readonly string[]).includes(rawType) ? (rawType as EnquiryType) : "",
    deadline: str(raw.deadline),
    scope: typeof raw.scope === "string" ? raw.scope.replace(CONTROL, "").trim().slice(0, LIMITS.scope + 1) : "",
    phone: str(raw.phone),
    budget: str(raw.budget),
  };
  const errors: FieldErrors = {};

  if (!value.name) errors.name = "Enter your name.";
  else if (value.name.length > LIMITS.name) errors.name = `Use ${LIMITS.name} characters or fewer.`;

  if (!value.email) errors.email = "Enter the email address we should reply to.";
  else if (value.email.length > LIMITS.email || !EMAIL_RE.test(value.email))
    errors.email = "Enter a valid email address, for example name@company.com.";

  if (!value.message) errors.message = "Tell us briefly about the project.";
  else if (value.message.length < LIMITS.minMessage)
    errors.message = `Add a little more detail (at least ${LIMITS.minMessage} characters).`;
  else if (value.message.length > LIMITS.message) errors.message = `Use ${LIMITS.message} characters or fewer.`;

  if (value.reference.length > LIMITS.reference) errors.reference = `Use ${LIMITS.reference} characters or fewer.`;
  else {
    const linkError = validateReference(value.reference);
    if (linkError) errors.reference = linkError;
  }

  if (value.scope.length > LIMITS.scope) errors.scope = `Use ${LIMITS.scope} characters or fewer.`;

  if (value.phone && !isValidPhone(value.phone)) errors.phone = "Enter a valid phone number, for example +91 81234 56789.";

  if (value.budget && !BUDGET_VALUES.includes(value.budget)) errors.budget = "Choose one of the listed budgets.";

  if (rawType && !value.projectType) errors.projectType = "Choose one of the listed project types.";

  if (value.deadline) {
    const d = new Date(`${value.deadline}T00:00:00Z`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value.deadline) || Number.isNaN(d.getTime()))
      errors.deadline = "Enter a date as YYYY-MM-DD.";
  }

  return Object.keys(errors).length ? { ok: false, errors, value } : { ok: true, value };
}

const ATTR_RE = /[^A-Za-z0-9._~\- +%]/g;
function attr(v: unknown, max = 100): string {
  return typeof v === "string" ? v.replace(ATTR_RE, "").slice(0, max) : "";
}

export function cleanAttribution(raw: unknown): EnquiryAttribution {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  return {
    utmSource: attr(r.utmSource),
    utmMedium: attr(r.utmMedium),
    utmCampaign: attr(r.utmCampaign),
    utmTerm: attr(r.utmTerm),
    utmContent: attr(r.utmContent),
    referrer: attr(r.referrer, 200),
  };
}

const ID_RE = /^[A-Za-z0-9-]{16,64}$/;
export function isValidSubmissionId(v: unknown): v is string {
  return typeof v === "string" && ID_RE.test(v);
}

/** Reads ?type= from the query or from the fragment ("#brief?type=..."). */
export function parseProjectType(search: string, hash: string): EnquiryType | "" {
  const fromHash = hash.includes("?") ? hash.slice(hash.indexOf("?")) : "";
  for (const s of [search, fromHash]) {
    const t = new URLSearchParams(s).get("type");
    if (t && (ENQUIRY_TYPES as readonly string[]).includes(t)) return t as EnquiryType;
  }
  return "";
}
