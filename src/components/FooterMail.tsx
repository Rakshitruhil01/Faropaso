"use client";

import { useId, useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import styles from "./FooterMail.module.css";

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;
const MAX_EMAIL = 254;

/**
 * Footer call to action. Takes an email and opens /talk with it filled in.
 * It does not send or store anything itself: the short form on /talk does that.
 */
export function FooterMail() {
  const router = useRouter();
  const id = useId();
  const errorId = `${id}-error`;
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const value = email.trim();
    if (!value || value.length > MAX_EMAIL || !EMAIL_RE.test(value)) {
      setError("Enter a valid email address, for example name@company.com.");
      return;
    }
    setError("");
    const href = `/talk?email=${encodeURIComponent(value)}`;
    // On /talk itself the form stays mounted, so a full load is what applies the new address.
    if (window.location.pathname === "/talk") {
      window.location.assign(href);
      return;
    }
    router.push(href);
  }

  return (
    <section className={styles.card} aria-labelledby={`${id}-title`}>
      <div className={styles.copy}>
        <span className={styles.badge} aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m4 7 8 6 8-6" />
          </svg>
        </span>
        <p className={styles.eyebrow}>Let’s talk</p>
        <h2 id={`${id}-title`} className={styles.title}>Have a launch coming up?</h2>
        <p className={styles.lead}>
          Leave your email and we’ll open the short form with it already filled in.
        </p>
      </div>

      <form className={styles.form} onSubmit={onSubmit} noValidate>
        <div className={styles.group} data-invalid={error ? "true" : "false"}>
          <label className="visually-hidden" htmlFor={`${id}-email`}>Email address</label>
          <span className={styles.field}>
            <svg className={styles.at} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" />
            </svg>
            <input
              id={`${id}-email`}
              className={styles.input}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="you@company.com"
              maxLength={MAX_EMAIL}
              required
              value={email}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? errorId : `${id}-hint`}
              onChange={(ev) => {
                setEmail(ev.target.value);
                if (error) setError("");
              }}
            />
          </span>
          <button type="submit" className={styles.button}>
            Open my brief
            <svg className={styles.arrow} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 10h12M11 5l5 5-5 5" />
            </svg>
          </button>
        </div>
        {error ? (
          <p className={styles.error} id={errorId} role="alert">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="10" cy="10" r="8" />
              <path d="M10 6v5M10 14h.01" />
            </svg>
            {error}
          </p>
        ) : (
          <p className={styles.hint} id={`${id}-hint`}>Next you only add your name and a few sentences.</p>
        )}
      </form>
    </section>
  );
}
