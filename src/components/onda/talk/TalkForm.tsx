"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import type { FormEvent, ReactNode } from "react";
import { enquiryContent as c } from "@/content/enquiry";
import { dialCodes, talkContent as t } from "@/content/talk";
import { track } from "@/lib/analytics";
import type { ServiceInterest } from "@/lib/analytics";
import { clearScopeHandoff, readScopeHandoff } from "@/components/estimator/handoff";
import { BUDGET_OPTIONS, parseProjectType, validateEnquiry } from "@/lib/enquiry";
import { LIMITS } from "@/lib/enquiry/types";
import type { EnquiryAttribution, EnquiryType, FieldErrors, FieldKey } from "@/lib/enquiry";
import { vars } from "../parts";

interface Values {
  firstName: string;
  lastName: string;
  email: string;
  dial: string;
  phone: string;
  message: string;
  budget: string;
  /** Not shown: carried in from the estimator's link (?type=) so the enquiry keeps its context. */
  projectType: EnquiryType | "";
  scope: string;
}
type Key = FieldKey | "firstName" | "lastName";
type Errors = Partial<Record<Key, string>>;

const EMPTY: Values = { firstName: "", lastName: "", email: "", dial: "+91", phone: "", message: "", budget: "", projectType: "", scope: "" };
const EMPTY_ATTR: EnquiryAttribution = { utmSource: "", utmMedium: "", utmCampaign: "", utmTerm: "", utmContent: "", referrer: "" };
type Phase = "idle" | "pending" | "failed" | "success";

/** The server rejects a form token younger than 1.5s (bot guard). Wait slightly longer so a fast, autofilled submit still succeeds. */
const MIN_TOKEN_AGE_MS = 1600;
/** Order used to find the first invalid field. */
const ORDER: Key[] = ["firstName", "lastName", "email", "phone", "message", "budget"];

function interest(v: EnquiryType | ""): ServiceInterest {
  return v === "agency-implementation" || v === "founder-launch" ? v : "unspecified";
}

function Chevron() {
  return (
    <svg className="tf__chev" viewBox="0 0 16 16" aria-hidden="true">
      <path d="m3.5 6 4.5 4.5L12.5 6" />
    </svg>
  );
}

/**
 * Underlined field with a floating label. The label floats on focus and while the field has a value
 * (inputs: :placeholder-shown, selects: the `filled` flag). The error sits in the gap below the line,
 * out of the flow, so showing it never moves the rest of the form.
 */
function TextField({
  id,
  label,
  required = false,
  error,
  filled = false,
  className = "",
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  filled?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`tf__field ${className}`.trim()} data-invalid={error ? "true" : undefined} data-filled={filled ? "true" : undefined}>
      {children}
      <label className="tf__label" htmlFor={id}>
        {label}
        {required ? <span className="tf__req" aria-hidden="true"> *</span> : null}
      </label>
      <span className="tf__bar" aria-hidden="true" />
      {error ? (
        <p className="tf__error" id={`${id}-error`}>
          <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5" /><path d="M8 4.8v3.9M8 11.2h.01" /></svg>
          {error}
        </p>
      ) : null}
    </div>
  );
}

/**
 * The contact form in the Onda design: first and last name, company email, optional phone with a country code,
 * the project in a few sentences and a budget band. Same delivery path as before: /api/enquiry with a signed form
 * token, a honeypot, server-side validation and a rate limit. Success is only shown once the server accepted it.
 * It also reads ?email= (the footer's email box), ?type= and the estimator's scope hand-off.
 */
export function TalkForm({ testMode, fallbackEmail }: { testMode: boolean; fallbackEmail: string }) {
  const uid = useId();
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [phase, setPhase] = useState<Phase>("idle");
  const [status, setStatus] = useState("");
  const [notice, setNotice] = useState("");
  const [reference, setReference] = useState("");

  const submissionId = useRef("");
  const formToken = useRef("");
  const tokenAt = useRef(0);
  const tokenPromise = useRef<Promise<void> | null>(null);
  const attribution = useRef<EnquiryAttribution>(EMPTY_ATTR);
  const startedTracked = useRef(false);
  const sending = useRef(false);
  const emailTouched = useRef(false);
  const typeTouched = useRef(false);
  const fields = useRef<Partial<Record<Key, HTMLElement | null>>>({});
  const successRef = useRef<HTMLHeadingElement>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);

  const id = (k: string) => `${uid}-${k}`;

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

    // Result of a no-JavaScript submit, which the API redirects back here with a flag.
    const flag = q.get("enquiry");
    if (flag === "invalid") setNotice("Your enquiry was not sent. Check the required fields and try again.");
    else if (flag === "failed" || flag === "limited" || flag === "unavailable") setNotice(c.failure);
    else if (flag === "sent") setNotice("Your enquiry was received.");

    // Carried in from the footer's email box. A normal editable value, never trusted.
    const mail = (q.get("email") ?? "").trim().slice(0, LIMITS.email);
    if (mail && !emailTouched.current) setValues((v) => ({ ...v, email: mail }));

    const type = parseProjectType(window.location.search, window.location.hash);
    if (type && !typeTouched.current) setValues((v) => ({ ...v, projectType: type }));

    const handoff = readScopeHandoff();
    if (handoff) setValues((v) => ({ ...v, scope: handoff.summary }));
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
    if (key === "email") emailTouched.current = true;
    if (errors[key as Key]) setErrors((e) => ({ ...e, [key]: undefined }));
    if (phase === "failed") setPhase("idle");
  }

  /** Server field errors use the API's keys; show them under the matching field of this form. */
  function fromServer(fe: FieldErrors): Errors {
    const e: Errors = {};
    if (fe.name) e.firstName = fe.name;
    if (fe.email) e.email = t.form.errors.email;
    if (fe.phone) e.phone = fe.phone;
    if (fe.message) e.message = t.form.errors.project;
    if (fe.budget) e.budget = t.form.errors.budget;
    return e;
  }

  function focusFirst(e: Errors) {
    const first = ORDER.find((k) => e[k]);
    (first ? fields.current[first] : null)?.focus();
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending.current) return;
    const honeypot = String(new FormData(e.currentTarget).get("contactPreference") ?? "");
    const first = values.firstName.trim();
    const last = values.lastName.trim();
    const phone = values.phone.trim() ? `${values.dial} ${values.phone.trim()}` : "";
    const result = validateEnquiry({
      name: `${first} ${last}`.trim(),
      email: values.email,
      message: values.message,
      reference: "",
      projectType: values.projectType,
      deadline: "",
      scope: values.scope,
      phone,
      budget: values.budget,
    });

    const next: Errors = {};
    if (!first) next.firstName = t.form.errors.firstName;
    if (!last) next.lastName = t.form.errors.lastName;
    if (first && last && !result.ok && result.errors.name) next.firstName = result.errors.name;
    if (!result.ok) {
      if (result.errors.email) next.email = t.form.errors.email;
      if (result.errors.phone) next.phone = result.errors.phone;
      if (result.errors.message) next.message = t.form.errors.project;
    }
    if (!values.budget) next.budget = t.form.errors.budget;

    if (Object.keys(next).length > 0 || !result.ok) {
      setErrors(next);
      setPhase("idle");
      setStatus("");
      focusFirst(next);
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
        setReference(data.id ?? "");
        setPhase("success");
        setStatus("");
        setNotice("");
        setValues(EMPTY);
        clearScopeHandoff();
        submissionId.current = crypto.randomUUID();
        track("enquiry_accepted", { service: interest(result.value.projectType) });
        requestAnimationFrame(() => successRef.current?.focus());
      } else if (res.status === 422 && data?.fieldErrors) {
        const mapped = fromServer(data.fieldErrors);
        setErrors(mapped);
        setPhase("idle");
        setStatus("");
        focusFirst(mapped);
      } else {
        // A rejected token must not be reused: drop it so the next attempt fetches a fresh one.
        if (data?.error === "invalid_token") {
          formToken.current = "";
          tokenAt.current = 0;
        }
        setStatus(res.status === 429 ? c.rateLimited : c.failure);
        setPhase("failed");
        statusRef.current?.focus();
      }
    } catch {
      setStatus(c.failure);
      setPhase("failed");
      statusRef.current?.focus();
    } finally {
      sending.current = false;
    }
  }

  const pending = phase === "pending";
  const f = t.form;
  const err = (k: Key) => errors[k];
  const describe = (k: Key) => (errors[k] ? `${id(k)}-error` : undefined);
  const ref = (k: Key) => (el: HTMLElement | null) => {
    fields.current[k] = el;
  };

  if (phase === "success") {
    const s = c.success;
    return (
      <div className="tf tf--done" data-phase="success">
        <span className="tf__check" aria-hidden="true">
          <svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="21" pathLength="1" /><path d="m14.5 25 6.5 6.5L33.5 18" pathLength="1" /></svg>
        </span>
        <h1 className="tf__title" id="talk-title" tabIndex={-1} ref={successRef}>{c.successTitle}</h1>
        <p className="tf__lead">{c.successBody}</p>
        {reference ? (
          <p className="tf__ref">
            <span>{s.refLabel}</span> <b>{reference}</b>
          </p>
        ) : null}
        <h2 className="tf__next-title">{s.nextHeading}</h2>
        <ol className="tf__next">
          {s.next.map((item, i) => (
            <li key={item.title} style={vars({ "--i": i })}>
              <span className="tf__n" aria-hidden="true">{i + 1}</span>
              <span><b>{item.title}</b> {item.body}</span>
            </li>
          ))}
        </ol>
        <p className="tf__note">{s.timingNote}</p>
        <div className="tf__actions">
          <button className="m-btn" type="button" onClick={() => { setPhase("idle"); setStatus(""); }}>
            <span className="m-btn__label">{f.another}</span>
          </button>
          <Link className="tf__home" href="/">{f.home}</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="tf" data-phase={phase}>
      <h1 className="tf__title" id="talk-title">{t.heading}</h1>

      {notice ? <p className="tf__notice" role="status">{notice}</p> : null}

      <form className="tf__form" onSubmit={onSubmit} onFocus={started} noValidate aria-busy={pending} aria-labelledby="talk-title">
        <div className="tf__pair">
          <TextField id={id("firstName")} label={f.firstName} required error={err("firstName")}>
            <input
              id={id("firstName")} className="tf__input" name="firstName" type="text" placeholder=" " autoComplete="given-name"
              required maxLength={LIMITS.name} value={values.firstName} aria-invalid={err("firstName") ? true : undefined}
              aria-describedby={describe("firstName")} ref={ref("firstName")}
              onChange={(e) => set("firstName", e.target.value)}
            />
          </TextField>
          <TextField id={id("lastName")} label={f.lastName} required error={err("lastName")}>
            <input
              id={id("lastName")} className="tf__input" name="lastName" type="text" placeholder=" " autoComplete="family-name"
              required maxLength={LIMITS.name} value={values.lastName} aria-invalid={err("lastName") ? true : undefined}
              aria-describedby={describe("lastName")} ref={ref("lastName")}
              onChange={(e) => set("lastName", e.target.value)}
            />
          </TextField>
        </div>

        <div className="tf__pair">
          <TextField id={id("email")} label={f.email} required error={err("email")}>
            <input
              id={id("email")} className="tf__input" name="email" type="email" inputMode="email" placeholder=" "
              autoComplete="email" required maxLength={LIMITS.email} value={values.email}
              aria-invalid={err("email") ? true : undefined} aria-describedby={describe("email")}
              ref={ref("email")} onChange={(e) => set("email", e.target.value)}
            />
          </TextField>
          <div className="tf__phone">
            <div className="tf__dial">
              <select
                className="tf__dialselect" name="dial" aria-label={f.phoneCode} value={values.dial}
                onChange={(e) => set("dial", e.target.value)}
              >
                {dialCodes.map((d) => (
                  <option key={d.code} value={d.code}>{d.label} {d.code}</option>
                ))}
              </select>
              <span className="tf__dialshown" aria-hidden="true">{values.dial}<Chevron /></span>
            </div>
            <TextField id={id("phone")} label={f.phone} error={err("phone")}>
              <input
                id={id("phone")} className="tf__input" name="phone" type="tel" inputMode="tel" placeholder=" "
                autoComplete="tel-national" maxLength={20} value={values.phone}
                aria-invalid={err("phone") ? true : undefined} aria-describedby={describe("phone")}
                ref={ref("phone")} onChange={(e) => set("phone", e.target.value)}
              />
            </TextField>
          </div>
        </div>

        <div className="tf__box" data-invalid={err("message") ? "true" : undefined}>
          <label className="tf__boxlabel" htmlFor={id("message")}>
            {f.project}<span className="tf__req" aria-hidden="true"> *</span>
          </label>
          <textarea
            id={id("message")} className="tf__area" name="message" rows={3} required maxLength={LIMITS.message}
            placeholder={f.projectPlaceholder} value={values.message}
            aria-invalid={err("message") ? true : undefined} aria-describedby={describe("message")}
            ref={ref("message")} onChange={(e) => set("message", e.target.value)}
          />
          {err("message") ? (
            <p className="tf__error" id={`${id("message")}-error`}>
              <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5" /><path d="M8 4.8v3.9M8 11.2h.01" /></svg>
              {err("message")}
            </p>
          ) : null}
        </div>

        <div className="tf__pair tf__pair--end">
          <TextField id={id("budget")} label={f.budget} required error={err("budget")} filled={Boolean(values.budget)} className="tf__field--select">
            <select
              id={id("budget")} className="tf__input tf__select" name="budget" required value={values.budget}
              aria-invalid={err("budget") ? true : undefined} aria-describedby={describe("budget")}
              ref={ref("budget")} onChange={(e) => set("budget", e.target.value)}
            >
              <option value="" hidden />
              {BUDGET_OPTIONS.map((b) => (
                <option key={b.value} value={b.value}>{b.label}</option>
              ))}
            </select>
            <Chevron />
          </TextField>
          {values.scope ? (
            <div className="tf__scope">
              <p><b>{f.scopeTitle}</b> {values.scope}</p>
              <button type="button" onClick={() => { set("scope", ""); clearScopeHandoff(); }}>{f.scopeClear}</button>
            </div>
          ) : null}
        </div>

        {/* Honeypot: real people never see or fill this. */}
        <div className="visually-hidden" aria-hidden="true">
          <label>Leave this field empty<input name="contactPreference" type="text" tabIndex={-1} autoComplete="off" defaultValue="" /></label>
        </div>

        <div className="tf__submit">
          <button className="m-btn tf__send" type="submit" disabled={pending}>
            <span className="m-btn__label">{pending ? c.submitting : f.submit}</span>
          </button>
          <p className="tf__legal">
            {f.privacyBefore}
            <a href={f.privacyLink.href}>{f.privacyLink.label}</a>
            {f.privacyAfter}
          </p>
        </div>

        <p
          className="tf__status" data-tone={phase === "failed" ? "bad" : undefined}
          role={phase === "failed" ? "alert" : "status"} aria-live="polite" tabIndex={-1} ref={statusRef}
        >
          {status}
          {phase === "failed" && fallbackEmail ? <> {c.failureFallback} <a href={`mailto:${fallbackEmail}`}>{fallbackEmail}</a></> : null}
        </p>
      </form>
      {!status && testMode ? <p className="tf__test">{c.testNotice}</p> : null}
    </div>
  );
}
