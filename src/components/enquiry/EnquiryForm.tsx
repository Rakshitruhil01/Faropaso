"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Button } from "@/components/ui";
import { enquiryContent as c } from "@/content/enquiry";
import { track } from "@/lib/analytics";
import type { ServiceInterest } from "@/lib/analytics";
import { clearScopeHandoff, readScopeHandoff } from "@/components/estimator/handoff";
import { isFigmaLink, parseProjectType, validateEnquiry } from "@/lib/enquiry";
import { LIMITS } from "@/lib/enquiry/types";
import type { EnquiryAttribution, EnquiryType, FieldErrors, FieldKey } from "@/lib/enquiry";
import styles from "./EnquiryForm.module.css";

interface Values {
  name: string;
  email: string;
  message: string;
  reference: string;
  projectType: EnquiryType | "";
  deadline: string;
  scope: string;
}
const EMPTY: Values = { name: "", email: "", message: "", reference: "", projectType: "", deadline: "", scope: "" };
const EMPTY_ATTR: EnquiryAttribution = { utmSource: "", utmMedium: "", utmCampaign: "", utmTerm: "", utmContent: "", referrer: "" };
type Phase = "idle" | "pending" | "failed" | "success";

/** The server rejects a form token younger than 1.5s (bot guard). Wait slightly longer so a fast, autofilled submit still succeeds. */
const MIN_TOKEN_AGE_MS = 1600;

function interest(t: EnquiryType | ""): ServiceInterest {
  return t === "agency-implementation" || t === "founder-launch" ? t : "unspecified";
}

export function EnquiryForm({
  testMode,
  headingId,
  fallbackEmail = "",
  showWork = false,
}: {
  testMode: boolean;
  headingId: string;
  /** Only passed when site.contacts.emailApproved. Empty means no email is shown or copyable. */
  fallbackEmail?: string;
  /** Offer a link to /work on the success screen when a case is visible. */
  showWork?: boolean;
}) {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [phase, setPhase] = useState<Phase>("idle");
  const [failure, setFailure] = useState("");
  const [reference, setReference] = useState("");
  const [notice, setNotice] = useState("");
  const [scopeFromEstimator, setScopeFromEstimator] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");

  const submissionId = useRef("");
  const formToken = useRef("");
  const tokenAt = useRef(0);
  const tokenPromise = useRef<Promise<void> | null>(null);
  const turnstileToken = useRef("");
  const turnstileEl = useRef<HTMLDivElement>(null);
  const [turnstileSiteKey, setTurnstileSiteKey] = useState("");
  const attribution = useRef<EnquiryAttribution>(EMPTY_ATTR);
  const typeTouched = useRef(false);
  const emailTouched = useRef(false);
  const scopeTouched = useRef(false);
  const startedTracked = useRef(false);
  const sending = useRef(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const alertRef = useRef<HTMLParagraphElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const [focusTick, setFocusTick] = useState(0);
  const [focusTarget, setFocusTarget] = useState<"errors" | "alert" | "success">("errors");

  useEffect(() => {
    submissionId.current = crypto.randomUUID();
    const q = new URLSearchParams(window.location.search);
    attribution.current = {
      utmSource: q.get("utm_source") ?? "",
      utmMedium: q.get("utm_medium") ?? "",
      utmCampaign: q.get("utm_campaign") ?? "",
      utmTerm: q.get("utm_term") ?? "",
      utmContent: q.get("utm_content") ?? "",
      referrer: (() => {
        try {
          return document.referrer ? new URL(document.referrer).hostname : "";
        } catch {
          return "";
        }
      })(),
    };
    const flag = q.get("enquiry");
    if (flag === "invalid") setNotice("Your enquiry was not sent. Check the required fields and try again.");
    else if (flag === "failed" || flag === "limited" || flag === "unavailable") setNotice(c.failure);
    else if (flag === "sent") setNotice("Your enquiry was received.");

    // The footer email box links here with ?email=. Shown as a normal editable value, never trusted.
    const mail = (q.get("email") ?? "").trim().slice(0, LIMITS.email);
    if (mail && !emailTouched.current) setValues((v) => ({ ...v, email: mail }));

    const applyType = () => {
      const t = parseProjectType(window.location.search, window.location.hash);
      if (t && !typeTouched.current) setValues((v) => ({ ...v, projectType: t }));
    };
    const applyScope = () => {
      if (scopeTouched.current) return;
      const handoff = readScopeHandoff();
      if (!handoff) return;
      setValues((v) => ({ ...v, scope: handoff.summary }));
      setScopeFromEstimator(true);
      setDetailsOpen(true);
    };
    const syncFromUrl = () => {
      applyType();
      applyScope();
    };
    syncFromUrl();

    let timer: ReturnType<typeof setTimeout> | undefined;
    const onClick = (e: MouseEvent) => {
      if (!(e.target instanceof Element)) return;
      if (!e.target.closest('a[href*="scope="], a[href*="type="]')) return;
      clearTimeout(timer);
      timer = setTimeout(syncFromUrl, 80);
    };
    window.addEventListener("hashchange", syncFromUrl);
    window.addEventListener("popstate", syncFromUrl);
    document.addEventListener("click", onClick);

    return () => {
      window.removeEventListener("hashchange", syncFromUrl);
      window.removeEventListener("popstate", syncFromUrl);
      document.removeEventListener("click", onClick);
      clearTimeout(timer);
    };
  }, []);

  // A validation error inside the optional block must be visible, not hidden behind a closed disclosure.
  useEffect(() => {
    if (errors.reference || errors.deadline || errors.scope) setDetailsOpen(true);
  }, [errors]);

  useEffect(() => {
    if (!focusTick) return;
    if (focusTarget === "success") successRef.current?.focus();
    else if (focusTarget === "errors") summaryRef.current?.focus();
    else alertRef.current?.focus();
  }, [focusTick, focusTarget]);

  const focusOn = (target: typeof focusTarget) => {
    setFocusTarget(target);
    setFocusTick((n) => n + 1);
  };

  const ensureFormToken = useCallback(() => {
    if (formToken.current) return Promise.resolve();
    if (!tokenPromise.current) {
      tokenPromise.current = fetch("/api/enquiry", { cache: "no-store" })
        .then((r) => (r.ok ? (r.json() as Promise<{ token?: string; turnstileSiteKey?: string }>) : null))
        .then((d) => {
          if (d?.token) {
            formToken.current = d.token;
            tokenAt.current = Date.now();
          }
          if (d?.turnstileSiteKey) setTurnstileSiteKey(d.turnstileSiteKey);
        })
        .catch(() => undefined)
        .finally(() => {
          tokenPromise.current = null;
        });
    }
    return tokenPromise.current;
  }, []);

  useEffect(() => {
    if (!turnstileSiteKey || !turnstileEl.current) return;
    const w = window as Window & {
      turnstile?: { render: (el: HTMLElement, opts: { sitekey: string; callback: (t: string) => void; "expired-callback": () => void }) => string; remove?: (id: string) => void };
    };
    let widgetId = "";
    const mount = () => {
      if (!turnstileEl.current || !w.turnstile || widgetId) return;
      widgetId = w.turnstile.render(turnstileEl.current, {
        sitekey: turnstileSiteKey,
        callback: (t) => {
          turnstileToken.current = t;
        },
        "expired-callback": () => {
          turnstileToken.current = "";
        },
      });
    };
    if (w.turnstile) {
      mount();
    } else if (!document.querySelector('script[data-turnstile="1"]')) {
      const s = document.createElement("script");
      s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      s.async = true;
      s.defer = true;
      s.dataset.turnstile = "1";
      s.addEventListener("load", mount, { once: true });
      document.head.appendChild(s);
    }
    return () => {
      if (widgetId) w.turnstile?.remove?.(widgetId);
    };
  }, [turnstileSiteKey]);

  const started = useCallback(() => {
    void ensureFormToken();
    if (startedTracked.current) return;
    startedTracked.current = true;
    track("brief_started", { service: interest(values.projectType) });
  }, [ensureFormToken, values.projectType]);

  function set<K extends keyof Values>(key: K, value: Values[K]) {
    if (key === "projectType") typeTouched.current = true;
    if (key === "email") emailTouched.current = true;
    if (key === "scope") scopeTouched.current = true;
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending.current) return;
    const form = new FormData(e.currentTarget);
    const honeypot = String(form.get("contactPreference") ?? "");
    const result = validateEnquiry({ ...values });
    if (!result.ok) {
      setErrors(result.errors);
      setPhase("idle");
      focusOn("errors");
      return;
    }
    setErrors({});
    sending.current = true;
    setPhase("pending");
    setFailure("");
    setNotice("");
    let next: typeof focusTarget = "alert";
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
          turnstileToken: turnstileToken.current || undefined,
          contactPreference: honeypot,
          attribution: attribution.current,
        }),
      });
      const data = (await res.json().catch(() => null)) as
        | { ok: boolean; id?: string; error?: string; fieldErrors?: FieldErrors }
        | null;
      if (res.ok && data?.ok) {
        setReference((data.id ?? submissionId.current).slice(0, 8));
        setPhase("success");
        next = "success";
        clearScopeHandoff();
        track("enquiry_accepted", { service: interest(result.value.projectType) });
      } else if (res.status === 422 && data?.fieldErrors) {
        setErrors(data.fieldErrors);
        setPhase("idle");
        next = "errors";
      } else {
        // A rejected token must not be reused: drop it so "Try again" fetches a fresh one.
        if (data?.error === "invalid_token") {
          formToken.current = "";
          tokenAt.current = 0;
        }
        setFailure(res.status === 429 ? c.rateLimited : c.failure);
        setPhase("failed");
      }
    } catch {
      setFailure(c.failure);
      setPhase("failed");
    } finally {
      sending.current = false;
      focusOn(next);
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(fallbackEmail);
      setCopyStatus(c.success.copied);
    } catch {
      setCopyStatus(c.success.copyFailed);
    }
  }

  if (phase === "success") {
    const s = c.success;
    return (
      <div className={`${styles.card} ${styles.success}`} ref={successRef} tabIndex={-1} role="status">
        <svg className={styles.check} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle className={styles.checkRing} cx="12" cy="12" r="10" pathLength="1" />
          <path className={styles.checkTick} d="m7.5 12.5 3 3 6-6.5" pathLength="1" />
        </svg>
        <h2 className={styles.successTitle}>{c.successTitle}</h2>
        <p className={styles.successBody}>{c.successBody}</p>
        <p className={styles.refRow}>
          <span>{s.refLabel}</span>
          <code>{reference}</code>
        </p>
        <div className={styles.successActions}>
          {showWork ? <Button href="/work-we-do">{s.workCta}</Button> : null}
          <Button href="/" variant={showWork ? "secondary" : "primary"}>{s.homeCta}</Button>
        </div>
        {fallbackEmail ? (
          <div className={styles.fallbackBox}>
            <p className={styles.timelineTitleText}>{s.fallbackHeading}</p>
            <p>{s.fallbackBody}</p>
            <p>
              <a href={`mailto:${fallbackEmail}`}>{fallbackEmail}</a>
            </p>
            <Button variant="secondary" onClick={copyEmail}>{s.copy}</Button>
            <p className={styles.hint} role="status">{copyStatus}</p>
          </div>
        ) : null}
        {testMode ? <p className={styles.test}>{c.testNotice}</p> : null}
      </div>
    );
  }

  const errorKeys = Object.keys(errors).filter((k) => errors[k as FieldKey]) as FieldKey[];
  const pending = phase === "pending";
  const f = c.fields;
  const hintFor: Partial<Record<FieldKey, boolean>> = { email: true, message: true, reference: true, scope: true };

  const field = (key: FieldKey) => ({
    id: `enq-${key}`,
    "aria-invalid": errors[key] ? (true as const) : undefined,
    "aria-describedby":
      [errors[key] ? `enq-${key}-err` : "", hintFor[key] ? `enq-${key}-hint` : ""].filter(Boolean).join(" ") || undefined,
    disabled: pending,
  });
  const err = (key: FieldKey) =>
    errors[key] ? (
      <p className={styles.error} id={`enq-${key}-err`}>
        <span className="visually-hidden">Error: </span>
        {errors[key]}
      </p>
    ) : null;
  const req = <span className={styles.req} aria-hidden="true">*</span>;

  const showFigma = values.reference && isFigmaLink(values.reference) && !errors.reference;

  return (
    <form
      className={`${styles.card} ${styles.form}`}
      method="post"
      action="/api/enquiry"
      noValidate
      onSubmit={onSubmit}
      onFocusCapture={started}
      aria-labelledby={headingId}
      aria-busy={pending}
    >
      {notice ? <p className={styles.notice} role="status">{notice}</p> : null}

      {errorKeys.length ? (
        <div className={styles.summary} ref={summaryRef} tabIndex={-1} role="alert">
          <p className={styles.summaryTitle}>Please fix {errorKeys.length === 1 ? "this field" : "these fields"}:</p>
          <ul>
            {errorKeys.map((k) => (
              <li key={k}>
                <a
                  href={`#enq-${k}`}
                  onClick={(ev) => {
                    ev.preventDefault();
                    document.getElementById(`enq-${k}`)?.focus();
                  }}
                >
                  {errors[k]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className={styles.stack}>
        <div className={styles.row}>
          <div className={styles.field}>
            <label htmlFor="enq-name">{f.name.label} {req}</label>
            <input {...field("name")} name="name" type="text" autoComplete="name" required value={values.name} onChange={(e) => set("name", e.target.value)} />
            {err("name")}
          </div>
          <div className={styles.field}>
            <label htmlFor="enq-email">{f.email.label} {req}</label>
            <input {...field("email")} name="email" type="email" autoComplete="email" inputMode="email" required value={values.email} onChange={(e) => set("email", e.target.value)} />
            <p className={styles.hint} id="enq-email-hint">{f.email.hint}</p>
            {err("email")}
          </div>
        </div>

        <div className={styles.field}>
          <label htmlFor="enq-message">{f.message.label} {req}</label>
          <textarea {...field("message")} name="message" rows={4} required value={values.message} onChange={(e) => set("message", e.target.value)} />
          <p className={styles.hint} id="enq-message-hint">{f.message.hint}</p>
          {err("message")}
        </div>

        <fieldset className={styles.choices}>
          <legend className={styles.choiceLegend}>{f.projectType.label}</legend>
          <div className={styles.choiceRow}>
            {c.projectTypes.map((t) => (
              <label key={t.value} className={styles.choice}>
                <input
                  type="radio"
                  name="projectType"
                  value={t.value}
                  checked={values.projectType === t.value}
                  disabled={pending}
                  onChange={() => set("projectType", t.value)}
                />
                <span>{t.label}</span>
              </label>
            ))}
          </div>
          {err("projectType")}
        </fieldset>

        <details className={styles.more} open={detailsOpen} onToggle={(e) => setDetailsOpen(e.currentTarget.open)}>
          <summary>
            <span>{c.more}</span>
            <span className={styles.moreTag}>{c.optional}</span>
          </summary>
          <div className={styles.moreBody}>
            <div className={styles.field}>
              <label htmlFor="enq-reference">{f.reference.label}</label>
              <input {...field("reference")} name="reference" type="text" autoComplete="off" inputMode="url" value={values.reference} onChange={(e) => set("reference", e.target.value)} />
              <p className={styles.hint} id="enq-reference-hint">
                {f.reference.hint}
                {showFigma ? <> {c.linkFigma}</> : null}
              </p>
              {err("reference")}
            </div>
            <div className={styles.field}>
              <label htmlFor="enq-deadline">{f.deadline.label}</label>
              <input {...field("deadline")} name="deadline" type="date" autoComplete="off" value={values.deadline} onChange={(e) => set("deadline", e.target.value)} />
              {err("deadline")}
            </div>
            <div className={styles.field}>
              <label htmlFor="enq-scope">{f.scope.label}</label>
              <textarea {...field("scope")} name="scope" rows={3} value={values.scope} onChange={(e) => set("scope", e.target.value)} />
              <p className={styles.hint} id="enq-scope-hint">
                {f.scope.hint}
                {scopeFromEstimator && values.scope ? <> {c.scopeFilled}</> : null}
              </p>
              {err("scope")}
            </div>
          </div>
        </details>
      </div>

      {/* Honeypot: hidden from people and assistive tech; bots fill it. */}
      <div className={styles.trap} aria-hidden="true" inert>
        <label htmlFor="enq-contactPreference">Leave this field empty</label>
        <input id="enq-contactPreference" name="contactPreference" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      {phase === "failed" ? (
        <div className={styles.failure}>
          <p role="alert" ref={alertRef} tabIndex={-1}>{failure}</p>
          {fallbackEmail ? (
            <p>
              {c.failureFallback} <a href={`mailto:${fallbackEmail}`}>{fallbackEmail}</a>
            </p>
          ) : null}
        </div>
      ) : null}

      {turnstileSiteKey ? <div ref={turnstileEl} /> : null}

      <div className={styles.actions}>
        <Button type="submit" size="lg" className={styles.submit} disabled={pending}>
          {pending ? c.submitting : phase === "failed" ? c.retry : c.submit}
        </Button>
        <p className={styles.hint} role="status">{pending ? c.sendingStatus : c.submitNote}</p>
      </div>
      <p className={styles.requiredNote}>{req} {c.requiredNote}</p>
      {testMode ? <p className={styles.test}>{c.testNotice}</p> : null}
    </form>
  );
}
