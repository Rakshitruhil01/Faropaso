"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { FormEvent } from "react";
import { isValidEmail } from "@/lib/enquiry";
import { LIMITS } from "@/lib/enquiry/types";



interface Props {
  label: string;
  placeholder: string;
  button: string;
  hint: string;
  /** Shown instead of the hint once the address has been accepted. Omit when the page changes right after. */
  done?: string;
  onValid: (email: string) => void;
  className?: string;
}

const ERROR = "Enter a valid email address, for example name@company.com.";

/**
 * A small one-field email box: a label, a pill with the field and a round submit button.
 * It validates with the same rule as the form and then hands the address on. It never sends or stores anything.
 */
function QuickEmail({ label, placeholder, button, hint, done, onValid, className = "" }: Props) {
  const id = useId();
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [accepted, setAccepted] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!isValidEmail(value)) {
      setError(ERROR);
      setAccepted(false);
      return;
    }
    setError("");
    onValid(value.trim());
    if (done) {
      setAccepted(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setAccepted(false), 4200);
    }
  }

  const state = error ? "error" : accepted ? "done" : "idle";
  const messageId = `${id}-msg`;

  return (
    <form className={`qm ${className}`.trim()} onSubmit={onSubmit} noValidate data-state={state}>
      <label className="qm__label" htmlFor={`${id}-email`}>{label}</label>
      <div className="qm__row">
        <svg className="qm__icon" viewBox="0 0 20 20" aria-hidden="true">
          <rect x="2.5" y="4.5" width="15" height="11" rx="2.5" />
          <path d="m3.5 6.5 6.5 4.5 6.5-4.5" />
        </svg>
        <input
          id={`${id}-email`}
          className="qm__input"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder={placeholder}
          maxLength={LIMITS.email}
          value={value}
          aria-invalid={error ? true : undefined}
          aria-describedby={messageId}
          onChange={(e) => {
            setValue(e.target.value);
            if (error) setError("");
          }}
        />
        <button className="qm__go" type="submit" aria-label={button}>
          <svg className="qm__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 3.5 13.5 8 9 12.5" /></svg>
          <svg className="qm__check" viewBox="0 0 16 16" aria-hidden="true"><path d="m3 8.5 3.2 3.2L13 4.5" /></svg>
        </button>
      </div>
      <p className="qm__msg" id={messageId} role={error ? "alert" : "status"}>
        {error || (accepted && done ? done : hint)}
      </p>
    </form>
  );
}

/** Home page: the address travels to the contact page, which opens with it filled in. */
export function HomeQuickEmail(q: { label: string; placeholder: string; button: string; hint: string }) {
  return (
    <QuickEmail
      label={q.label}
      placeholder={q.placeholder}
      button={q.button}
      hint={q.hint}
      onValid={(email) => window.location.assign(`/talk?email=${encodeURIComponent(email)}`)}
    />
  );
}
