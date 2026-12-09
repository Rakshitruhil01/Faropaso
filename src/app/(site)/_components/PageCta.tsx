import { site } from "@/content";
import { pageCta } from "@/content/pages";
import { Button, Reveal, Section } from "@/components/ui";
import styles from "./PageCta.module.css";

const STEP_ICONS = [
  // file going up
  <path key="send" d="M7 3h7l5 5v13H7zM14 3v5h5M12 18v-6M9.5 14.5 12 12l2.5 2.5" />,
  // magnifier over a page
  <path key="review" d="M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13ZM15.5 15.5 21 21M8 10.5h5M8 8h3" />,
  // speech bubble with a tick
  <path key="reply" d="M4 5h16v11H9l-5 4zM8.5 10.5l2 2 4-4" />,
];

/** Closing call to action for the extra pages. The promise is shown as three steps; same CTA and destination as everywhere else. */
export function PageCta({ href = site.cta.href, label = site.cta.label }: { href?: string; label?: string }) {
  return (
    <Section variant="accent" labelledBy="page-cta-title">
      <Reveal className={styles.wrap}>
        <div className={styles.copy}>
          <h2 id="page-cta-title" className={styles.title}>{pageCta.title}</h2>
          <Button href={href} size="lg">{label}</Button>
        </div>
        <ol className={styles.steps}>
          {pageCta.steps.map((s, i) => (
            <li key={s.title} className={styles.step} style={{ "--i": i } as React.CSSProperties}>
              <span className={styles.icon}>
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                  {STEP_ICONS[i]}
                </svg>
              </span>
              <span className={styles.num} aria-hidden="true">0{i + 1}</span>
              <strong className={styles.stepTitle}>{s.title}</strong>
              <span className={styles.stepText}>{s.text}</span>
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  );
}
