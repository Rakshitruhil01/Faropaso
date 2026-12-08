import { site } from "@/content";
import Link from "next/link";
import type { WorkCase } from "@/content/work";
import { caseLabel, resolveMedia } from "./lib";
import { DemoStage } from "@/components/demo";
import { Button } from "@/components/ui";
import { WorkScreen } from "./WorkScreen";
import { CaseViewed, DemoLink } from "./WorkTracking";
import styles from "./work.module.css";

function Step({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <section className={styles.step} aria-labelledby={`case-${n}`}>
      <h2 id={`case-${n}`} className={styles.stepTitle}>{title}</h2>
      <div className={styles.stepBody}>{children}</div>
    </section>
  );
}

/** Case template: audience and problem, starting state, constraint, decision, result, evidence, enquiry. */
export function CaseTemplate({ c }: { c: WorkCase }) {
  const label = caseLabel(c);
  const decisionShot = resolveMedia(c.decision?.media);
  const desktop = resolveMedia(c.assets.desktop);
  const mobile = resolveMedia(c.assets.mobile);
  const links = [
    c.links.live && { href: c.links.live, text: "Open the live build" },
    c.links.staging && { href: c.links.staging, text: "Open the staging build" },
    c.links.walkthrough && { href: c.links.walkthrough, text: "Watch the walkthrough" },
  ].filter((l): l is { href: string; text: string } => !!l);

  return (
    <article className={`container ${styles.case}`}>
      <CaseViewed slug={c.slug} />
      <p className={styles.eyebrow}><Link href="/work-we-do">Selected work</Link></p>
      {label && <p className={styles.badge}>{label}</p>}
      <h1 className={styles.caseTitle}>{c.title}</h1>
      <p className={styles.summary}>{c.summary}</p>
      <dl className={styles.facts}>
        <div><dt>Buyer task</dt><dd>{c.buyerTask}</dd></div>
        <div><dt>Our contribution</dt><dd>{c.role}</dd></div>
      </dl>

      {(c.audience || c.problem) && (
        <Step n="audience" title="Audience and problem">
          {c.audience && <p><strong>Audience.</strong> {c.audience}</p>}
          {c.problem && <p><strong>Problem.</strong> {c.problem}</p>}
        </Step>
      )}
      {c.startingState && (
        <Step n="start" title="Starting state"><p>{c.startingState}</p></Step>
      )}
      {c.constraint && (
        <Step n="constraint" title="Implementation constraint"><p>{c.constraint}</p></Step>
      )}
      {c.decision && (
        <Step n="decision" title="One decision">
          <p><strong>{c.decision.title}.</strong> {c.decision.detail}</p>
          {decisionShot ? (
            <figure className={styles.figure}>
              <WorkScreen item={decisionShot} label="decision screen" />
              <figcaption>{c.decision.caption}</figcaption>
            </figure>
          ) : null}
        </Step>
      )}
      {c.sampleDemo && !(desktop?.src || mobile?.src) && (
        <Step n="sample" title="Sample screens">
          <DemoStage />
        </Step>
      )}
      {(desktop?.src || mobile?.src || !c.sampleDemo) && (desktop || mobile) && (
        <Step n="result" title="Result on desktop and mobile">
          <div className={styles.results}>
            {desktop && (
              <figure className={styles.figure}>
                <WorkScreen item={desktop} label="desktop result" />
                <figcaption>Desktop</figcaption>
              </figure>
            )}
            {mobile && (
              <figure className={`${styles.figure} ${styles.mobileFig}`}>
                <WorkScreen item={mobile} label="mobile result" />
                <figcaption>Mobile</figcaption>
              </figure>
            )}
          </div>
        </Step>
      )}
      {(c.evidence.length > 0 || links.length > 0) && (
        <Step n="evidence" title="Evidence">
          {c.evidence.length > 0 && (
            <ul className={styles.evidence}>
              {c.evidence.map((e) => (
                <li key={e.label}>
                  <strong>{e.label}.</strong> {e.detail}
                  {e.source && <span className={styles.source}> Source and period: {e.source}</span>}
                </li>
              ))}
            </ul>
          )}
          {links.length > 0 && (
            <p className={styles.links}>
              {links.map((l) => (
                <DemoLink key={l.href} slug={c.slug} className="text-link" href={l.href}>{l.text}</DemoLink>
              ))}
            </p>
          )}
        </Step>
      )}

      <aside className={styles.enquiry} aria-labelledby="case-enquiry">
        <h2 id="case-enquiry" className={styles.stepTitle}>Planning something similar?</h2>
        <p>Send your design or tell us what you’re launching. We’ll review the scope and reply with the next step.</p>
        <Button href={site.cta.href}>{site.cta.label}</Button>
      </aside>
    </article>
  );
}

