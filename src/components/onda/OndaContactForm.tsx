"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { enquiryContent as c } from "@/content/enquiry";
import { track } from "@/lib/analytics";
import type { ServiceInterest } from "@/lib/analytics";
import { validateEnquiry } from "@/lib/enquiry";
import { LIMITS } from "@/lib/enquiry/types";
import type { EnquiryAttribution, EnquiryType, FieldErrors, FieldKey } from "@/lib/enquiry";

interface Values {
  name: string;
  email: string;
  message: string;
  reference: string;
  projectType: EnquiryType | "";
}
const EMPTY: Values = { name: "", email: "", message: "", reference: "", projectType: "" };
const EMPTY_ATTR: EnquiryAttribution = { utmSource: "", utmMedium: "", utmCampaign: "", utmTerm: "", utmContent: "", referrer: "" };
type Phase = "idle" | "pending" | "failed" | "success";

/** The server rejects a form token younger than 1.5s (bot guard). Wait slightly longer so a fast, autofilled submit still succeeds. */
const MIN_TOKEN_AGE_MS = 1600;

function interest(t: EnquiryType | ""): ServiceInterest {
  return t === "agency-implementation" || t === "founder-launch" ? t : "unspecified";
}

/**
 * Home-page enquiry form in the Onda design. Same delivery path as /talk: it talks to /api/enquiry
 * (signed form token, honeypot, server-side validation, rate limit) and only confirms success once the
 * server has accepted the enquiry.
 */
export function OndaContactForm({ testMode }: { testMode: boolean }) {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [phase, setPhase] = useState<Phase>("idle");
  const [status, setStatus] = useState("");

  const submissionId = useRef("");
  const formToken = useRef("");
  const tokenAt = useRef(0);
  const tokenPromise = useRef<Promise<void> | null>(null);
  const attribution = useRef<EnquiryAttribution>(EMPTY_ATTR);
  const startedTracked = useRef(false);
  const sending = useRef(false);
  const statusRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    submissionId.current = crypto.randomUUID();
    const q = new URLSearchParams(window.location.search);
    let referrer = "";
    try {
      referrer = document.referrer ? new URL(document.referrer).hostname : "";
    } catch {
      referrer = "";
    }
    attribution.current = {
      utmSource: q.get("utm_source") ?? "",
      utmMedium: q.get("utm_medium") ?? "",
      utmCampaign: q.get("utm_campaign") ?? "",
      utmTerm: q.get("utm_term") ?? "",
      utmContent: q.get("utm_content") ?? "",
      referrer,
    };
  }, []);

  const ensureFormToken = useCallback(() => {
    if (formToken.current) return Promise.resolve();
    if (!tokenPromise.current) {
      tokenPromise.current = fetch("/api/enquiry", { cache: "no-store" })
        .then((r) => (r.ok ? (r.json() as Promise<{ token?: string }>) : null))
        .then((d) => {
          if (d?.token) {
            formToken.current = d.token;
            tokenAt.current = Date.now();
          }
        })
        .catch(() => undefined)
        .finally(() => {
          tokenPromise.current = null;
        });
    }
    return tokenPromise.current;
  }, []);

  const started = useCallback(() => {
    void ensureFormToken();
    if (startedTracked.current) return;
    startedTracked.current = true;
    track("brief_started", { service: interest(values.projectType) });
  }, [ensureFormToken, values.projectType]);

  function set<K extends keyof Values>(key: K, value: Values[K]) {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
    if (phase === "success") setPhase("idle");
  }

  function describe(errs: FieldErrors): string {
    const messages = (Object.keys(errs) as FieldKey[]).map((k) => errs[k]).filter(Boolean);
    return messages.join(" ");
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending.current) return;
    const honeypot = String(new FormData(e.currentTarget).get("contactPreference") ?? "");
    const result = validateEnquiry({ ...values, deadline: "", scope: "" });
    if (!result.ok) {
      setErrors(result.errors);
      setStatus(describe(result.errors));
      setPhase("idle");
      statusRef.current?.focus();
      return;
    }
    setErrors({});
    sending.current = true;
    setPhase("pending");
    setStatus(c.sendingStatus);
    try {
      await ensureFormToken();
      const wait = MIN_TOKEN_AGE_MS - (Date.now() - tokenAt.current);
      if (formToken.current && wait > 0) await new Promise((r) => setTimeout(r, wait));
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...result.value,
          submissionId: submissionId.current,
          formToken: formToken.current,
          contactPreference: honeypot,
          attribution: attribution.current,
        }),
      });
      const data = (await res.json().catch(() => null)) as
        | { ok: boolean; id?: string; error?: string; fieldErrors?: FieldErrors }
        | null;
      if (res.ok && data?.ok) {
        setPhase("success");
        setStatus(`${c.successTitle} ${c.successBody}`);
        setValues(EMPTY);
        submissionId.current = crypto.randomUUID();
        track("enquiry_accepted", { service: interest(result.value.projectType) });
      } else if (res.status === 422 && data?.fieldErrors) {
        setErrors(data.fieldErrors);
        setStatus(describe(data.fieldErrors));
        setPhase("idle");
      } else {
        // A rejected token must not be reused: drop it so the next attempt fetches a fresh one.
        if (data?.error === "invalid_token") {
          formToken.current = "";
          tokenAt.current = 0;
        }
        setStatus(res.status === 429 ? c.rateLimited : c.failure);
        setPhase("failed");
      }
    } catch {
      setStatus(c.failure);
      setPhase("failed");
    } finally {
      sending.current = false;
      statusRef.current?.focus();
    }
  }

  const pending = phase === "pending";
  const f = c.fields;
  const bad = (k: FieldKey) => (errors[k] ? true : undefined);

  return (
    <form className="contact__form m-surface" onSubmit={onSubmit} onFocus={started} noValidate aria-busy={pending}>
      <div className="contact__pair">
        <label className="m-text-6">
          {f.name.label}
          <input className="m-field" name="name" type="text" autoComplete="name" required maxLength={LIMITS.name}
            value={values.name} onChange={(e) => set("name", e.target.value)} aria-invalid={bad("name")} />
        </label>
        <label className="m-text-6">
          {f.email.label}
          <input className="m-field" name="email" type="email" autoComplete="email" required maxLength={LIMITS.email}
            value={values.email} onChange={(e) => set("email", e.target.value)} aria-invalid={bad("email")} />
        </label>
      </div>
      <div className="contact__pair">
        <label className="m-text-6">
          {f.reference.label}
          <input className="m-field" name="reference" type="text" autoComplete="organization" maxLength={LIMITS.reference}
            value={values.reference} onChange={(e) => set("reference", e.target.value)} aria-invalid={bad("reference")} />
        </label>
        <label className="m-text-6">
          {f.projectType.label}
          <select className="m-field" name="projectType" value={values.projectType}
            onChange={(e) => set("projectType", e.target.value as EnquiryType | "")}>
            <option value="">Choose one</option>
            {c.projectTypes.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>
        </label>
      </div>
      <label className="m-text-6">
        {f.message.label}
        <textarea className="m-field" name="message" rows={3} required maxLength={LIMITS.message}
          value={values.message} onChange={(e) => set("message", e.target.value)} aria-invalid={bad("message")} />
      </label>
      {/* Honeypot: real people never see or fill this. */}
      <div className="visually-hidden" aria-hidden="true">
        <label>Leave this field empty<input name="contactPreference" type="text" tabIndex={-1} autoComplete="off" defaultValue="" /></label>
      </div>
      <div className="contact__actions">
        <button className="m-btn" type="submit" disabled={pending}>
          <span className="m-btn__label">{pending ? c.submitting : c.submit}</span>
        </button>
        <p className="m-text contact__status" role="status" aria-live="polite" tabIndex={-1} ref={statusRef}>
          {status || c.submitNote}
          {testMode ? ` ${c.testNotice}` : ""}
        </p>
      </div>
    </form>
  );
}
