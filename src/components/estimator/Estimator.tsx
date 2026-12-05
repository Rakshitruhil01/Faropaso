"use client";

import { useState } from "react";
import { Button, Eyebrow } from "@/components/ui";
import { estimatorContent as c } from "@/content/estimator";
import {
  DEFAULT_SCOPE,
  buildScopeSummary,
  scopeBriefHref,
  storeScopeHandoff,
  type ScopeSelection,
} from "./handoff";
import styles from "./Estimator.module.css";

type ChoiceKey = "pages" | "cms" | "forms" | "migration";

/**
 * Scope estimator. Native radios and checkboxes (keyboard operable), no prices.
 * The summary is plain text built from the selection; "Use this in my brief" stores a
 * short code (sessionStorage + `?scope=CODE`) for the enquiry form. See ./handoff.ts.
 */
export function Estimator({ headingLevel = 2 }: { headingLevel?: 2 | 3 }) {
  const [scope, setScope] = useState<ScopeSelection>(DEFAULT_SCOPE);
  const [status, setStatus] = useState("");
  const summary = buildScopeSummary(scope);
  const Heading = `h${headingLevel}` as "h2" | "h3";

  const setChoice = (key: ChoiceKey, value: number) => {
    setScope((s) => ({ ...s, [key]: value }));
    setStatus("");
  };
  const toggleIntegration = (flag: number) => {
    setScope((s) => ({ ...s, integrations: s.integrations ^ flag }));
    setStatus("");
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setStatus(c.actions.copied);
    } catch {
      setStatus(c.actions.copyFailed);
    }
  };

  return (
    <div className={styles.wrap} id={c.id}>
      <div className={styles.head}>
        <Eyebrow>{c.eyebrow}</Eyebrow>
        <Heading id="estimator-title" className={styles.title}>{c.title}</Heading>
        <p className={styles.lead}>{c.intro}</p>
      </div>

      <div className={styles.grid}>
        <form className={styles.form} aria-labelledby="estimator-title" onSubmit={(e) => e.preventDefault()}>
          {c.groups.map((g) => (
            <fieldset key={g.key} className={styles.group}>
              <legend className={styles.legend}>{g.legend}</legend>
              <p className={styles.hint} id={`est-${g.key}-hint`}>{g.hint}</p>
              <div className={styles.options}>
                {g.options.map((o) => (
                  <label key={o.value} className={styles.option}>
                    <input
                      type="radio"
                      name={`est-${g.key}`}
                      value={o.value}
                      checked={scope[g.key] === o.value}
                      aria-describedby={`est-${g.key}-hint`}
                      onChange={() => setChoice(g.key, o.value)}
                    />
                    <span>{o.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          ))}

          <fieldset className={styles.group}>
            <legend className={styles.legend}>{c.integrations.legend}</legend>
            <p className={styles.hint} id="est-integrations-hint">{c.integrations.hint}</p>
            <div className={styles.options}>
              {c.integrations.options.map((o) => (
                <label key={o.value} className={styles.option}>
                  <input
                    type="checkbox"
                    name="est-integrations"
                    value={o.value}
                    checked={(scope.integrations & o.value) !== 0}
                    aria-describedby="est-integrations-hint"
                    onChange={() => toggleIntegration(o.value)}
                  />
                  <span>{o.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </form>

        <aside className={styles.panel} aria-labelledby="estimator-summary-title">
          <h3 id="estimator-summary-title" className={styles.panelTitle}>{c.summary.title}</h3>
          <div className={styles.summary} tabIndex={0} role="group" aria-label={c.summary.title}>
            {summary.split("\n").map((line, i) => (
              <p key={i} className={line.startsWith("- ") ? styles.line : undefined}>{line || "\u00a0"}</p>
            ))}
          </div>
          <div className={styles.actions}>
            <Button
              href={scopeBriefHref(scope)}
              onClick={() => {
                storeScopeHandoff(scope);
              }}
            >
              {c.actions.use}
            </Button>
            <Button variant="secondary" onClick={copy}>{c.actions.copy}</Button>
            <Button
              variant="ghost"
              onClick={() => {
                setScope(DEFAULT_SCOPE);
                setStatus("");
              }}
            >
              {c.actions.reset}
            </Button>
          </div>
          <p className={styles.status} role="status" aria-live="polite">{status}</p>
          <p className={styles.note}>{c.actions.note}</p>
        </aside>
      </div>
    </div>
  );
}
