import type { DemoSite } from "@/content/demo";
import styles from "./demo.module.css";

export type MockVariant = "desktop" | "tablet" | "phone";

/**
 * A code-drawn sample page. Sized in `em`, so it scales as a picture with its frame.
 * Purely illustrative; the parent frame supplies the accessible name.
 * `live` + `active` drive the automatic walkthrough (checklist ticks, typed email, pointer, confirmation).
 */
export function DemoMock({
  site,
  compact = false,
  variant,
  live = false,
  active = 0,
}: {
  site: DemoSite;
  /** Back-compat shorthand for the phone layout. */
  compact?: boolean;
  variant?: MockVariant;
  live?: boolean;
  active?: number;
}) {
  const v: MockVariant = variant ?? (compact ? "phone" : "desktop");
  const signupStep = site.sections.length + 1;
  const cls = [styles.mock, v === "phone" ? styles.compact : "", v === "tablet" ? styles.tablet : ""].filter(Boolean).join(" ");

  return (
    <div className={cls} data-demo-page data-live={live ? "true" : undefined} data-active={live ? active : undefined}>
      <div className={styles.mockNav}>
        <span className={styles.mockBrand}>
          <span className={styles.mockDot} />
          {site.brand}
        </span>
        {v !== "phone" && (
          <span className={styles.mockLinks}>
            {site.nav.map((n) => (
              <span key={n}>{n}</span>
            ))}
          </span>
        )}
        {v === "phone" && <span className={styles.mockBurger} />}
      </div>

      <div className={styles.mockHero} data-demo-step="0" data-on={live && active === 0 ? "true" : undefined}>
        <div className={styles.mockCopy}>
          <p className={styles.mockEyebrow}>{site.eyebrow}</p>
          <p className={styles.mockH1}>{site.headline}</p>
          <p className={styles.mockSub}>{site.sub}</p>
          <div className={styles.mockBtns}>
            <span className={styles.mockPrimary} data-demo-target>{site.cta}</span>
            <span className={styles.mockGhost}>{site.secondaryCta}</span>
          </div>
        </div>
        <div className={styles.mockArt}>
          <div className={styles.artBoard}>
            <p className={styles.widgetTitle}>{site.widget.title}</p>
            {site.widget.rows.map((r, i) => (
              <div key={r.label} className={styles.widgetRow} style={{ "--i": i } as React.CSSProperties}>
                <span className={styles.tick}>
                  <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.4 6.4 5 9l4.6-5.4" /></svg>
                </span>
                <span className={styles.widgetLabel}>{r.label}</span>
                <span className={styles.widgetState}>{r.state}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {site.sections.map((s, i) => (
        <div key={s.id} className={styles.mockSection} data-demo-step={i + 1} data-on={live && active === i + 1 ? "true" : undefined}>
          <p className={styles.mockH2}>{s.heading}</p>
          <div className={styles.mockCards}>
            {s.items.map((it, j) => (
              <div
                key={it.title}
                className={styles.mockCard}
                style={{ "--i": j } as React.CSSProperties}
                data-demo-target={j === 1 ? "" : undefined}
              >
                <span className={styles.mockIcon} />
                <p className={styles.mockCardTitle}>{it.title}</p>
                <p className={styles.mockCardText}>{it.text}</p>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className={`${styles.mockSection} ${styles.mockSignup}`} data-demo-step={signupStep} data-on={live && active === signupStep ? "true" : undefined}>
        <p className={styles.mockH2}>{site.signup.heading}</p>
        <p className={styles.mockSignupText}>{site.signup.text}</p>
        <div className={styles.form}>
          <div className={styles.field}>
            <span className={styles.fieldLabel}>{site.signup.fieldLabel}</span>
            <span className={styles.input}>
              <span className={styles.typed} style={{ "--chars": site.signup.email.length } as React.CSSProperties}>{site.signup.email}</span>
              <span className={styles.caret} />
            </span>
          </div>
          <span className={styles.submit} data-demo-target>{site.signup.button}</span>
        </div>
        <p className={styles.success}>
          <span className={styles.successMark}>
            <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.4 6.4 5 9l4.6-5.4" /></svg>
          </span>
          {site.signup.success}
        </p>
      </div>

      <div className={styles.mockFoot}>{site.brand} · Sample data</div>

      {live && (
        <span className={styles.cursor} aria-hidden="true" data-demo-cursor>
          <svg viewBox="0 0 16 20"><path d="M1.5 1.2v14.2l3.7-3.4 2.5 5.6 2.4-1.1-2.5-5.5 5-.3Z" /></svg>
          <i key={active} className={styles.ripple} />
        </span>
      )}
    </div>
  );
}
