/**
 * Scope handoff contract: estimator (task 015) -> enquiry form (task 016).
 *
 * Two channels, both free of personal data (the estimator has no free-text input):
 *
 * 1. URL param  `?scope=CODE`  where CODE looks like `p2c1f1m0i5`
 *    p pages (1..4), c cms (0..2), f forms (0..2), m migration (0..2), i integrations bit mask (0..15).
 *    The enquiry reads it, calls `decodeScope(code)` and `buildScopeSummary(scope)` to rebuild the text.
 *    The summary text itself is never placed in a URL.
 * 2. sessionStorage key `SCOPE_STORAGE_KEY` holding JSON `{ v: 1, code: string }`.
 *
 * Enquiry side: call `readScopeHandoff()` once on mount (client only). It returns
 * `{ code, scope, summary } | null`, preferring the URL, then sessionStorage. Prefill the
 * message textarea with `summary` only if it is empty, keep it editable, and call
 * `clearScopeHandoff()` after a confirmed submission. Never forward the summary to analytics.
 */
import { estimatorContent } from "@/content/estimator";

export const SCOPE_PARAM = "scope";
export const SCOPE_STORAGE_KEY = "faropaso.scope.v1";

export interface ScopeSelection {
  pages: number;
  cms: number;
  forms: number;
  migration: number;
  integrations: number;
}

export const DEFAULT_SCOPE: ScopeSelection = { pages: 1, cms: 0, forms: 1, migration: 0, integrations: 0 };

const CODE_RE = /^p([1-4])c([0-2])f([0-2])m([0-2])i(\d{1,2})$/;

export function encodeScope(s: ScopeSelection): string {
  return `p${s.pages}c${s.cms}f${s.forms}m${s.migration}i${s.integrations}`;
}

/** Returns null for anything that is not a valid code. */
export function decodeScope(code: string | null | undefined): ScopeSelection | null {
  if (!code) return null;
  const m = CODE_RE.exec(code.trim());
  if (!m) return null;
  const integrations = Number(m[5]);
  if (integrations > 15) return null;
  return { pages: Number(m[1]), cms: Number(m[2]), forms: Number(m[3]), migration: Number(m[4]), integrations };
}

/** Plain-text scope summary. No prices. Safe to paste into the enquiry message. */
export function buildScopeSummary(s: ScopeSelection): string {
  const line = (key: "pages" | "cms" | "forms" | "migration", label: string) => {
    const group = estimatorContent.groups.find((g) => g.key === key);
    const opt = group?.options.find((o) => o.value === s[key]);
    return `- ${label}: ${opt ? opt.summary : "Not specified"}`;
  };
  const picked = estimatorContent.integrations.options.filter((o) => (s.integrations & o.value) !== 0);
  const integrations = picked.length > 0 ? picked.map((o) => o.summary).join("; ") : estimatorContent.summary.noIntegrations;
  return [
    estimatorContent.summary.heading,
    line("pages", "Pages"),
    line("cms", "Editing and CMS"),
    line("forms", "Forms"),
    `- Integrations: ${integrations}`,
    line("migration", "Migration"),
    "",
    estimatorContent.summary.footer,
  ].join("\n");
}

export interface ScopeHandoff {
  code: string;
  scope: ScopeSelection;
  summary: string;
}

export function storeScopeHandoff(scope: ScopeSelection): string {
  const code = encodeScope(scope);
  try {
    window.sessionStorage.setItem(SCOPE_STORAGE_KEY, JSON.stringify({ v: 1, code }));
  } catch {
    // Storage blocked: the URL param still carries the short code.
  }
  return code;
}

export function clearScopeHandoff(): void {
  try {
    window.sessionStorage.removeItem(SCOPE_STORAGE_KEY);
  } catch {
    // ignore
  }
}

/** Client only. URL param wins, then sessionStorage. */
export function readScopeHandoff(): ScopeHandoff | null {
  let code: string | null = null;
  try {
    code = new URLSearchParams(window.location.search).get(SCOPE_PARAM);
  } catch {
    code = null;
  }
  let scope = decodeScope(code);
  if (!scope) {
    try {
      const raw = window.sessionStorage.getItem(SCOPE_STORAGE_KEY);
      const parsed = raw ? (JSON.parse(raw) as { v?: number; code?: string }) : null;
      code = parsed && parsed.v === 1 && typeof parsed.code === "string" ? parsed.code : null;
      scope = decodeScope(code);
    } catch {
      scope = null;
    }
  }
  if (!scope || !code) return null;
  return { code, scope, summary: buildScopeSummary(scope) };
}

/** Link to the brief carrying only the short code. */
export function scopeBriefHref(scope: ScopeSelection): string {
  return `/?${SCOPE_PARAM}=${encodeScope(scope)}#brief`;
}
