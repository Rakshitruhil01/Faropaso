import { workCopy } from "@/content/work";
import { DemoStage } from "@/components/demo";
import { Button, Eyebrow, Reveal } from "@/components/ui";
import { caseHref, caseLabel, getVisibleWork, previewHref, resolveMedia } from "./lib";
import { WorkShowcase } from "./WorkShowcase";
import { WorkViewed } from "./WorkTracking";
import styles from "./work.module.css";

/**
 * The selected work page body. DOM order is the reading order on every screen: heading and one disclosure,
 * the preview, then the written context (intro, task, contribution). On desktop the context sits under the
 * heading in the left column beside the preview. Renders nothing when no visible work exists.
 */
export function SelectedWork() {
  const items = getVisibleWork();
  if (items.length === 0) return null;
  const [c] = items; // one strong example is enough; add more only with distinct evidence
  const label = caseLabel(c);
  const desktop = resolveMedia(c.assets.desktop);
  const mobile = resolveMedia(c.assets.mobile);
  const hasRealScreens = !!(desktop?.src || mobile?.src);

  const notes: { label: string; value: string }[] = [];
  if (c.audience) notes.push({ label: workCopy.noteLabels.audience, value: c.audience });
  if (c.constraint) notes.push({ label: workCopy.noteLabels.constraint, value: c.constraint });
  if (c.decision) notes.push({ label: workCopy.decisionLabel, value: c.decision.title });

  return (
    <>
      <header className={`container ${styles.pageHead}`}>
        <Eyebrow>{workCopy.eyebrow}</Eyebrow>
        <h1 className={styles.pageTitle}>{workCopy.pageTitle}</h1>
      </header>

      <WorkViewed slug={c.slug} id="work" className={styles.band} labelledBy="work-title">
        <div className="container">
          <div className={styles.sheet}>
            <div className={styles.head}>
              {label && <p className={styles.badge}>{label}</p>}
              <h2 id="work-title" className={styles.title}>{c.title}</h2>
            </div>

            <div className={styles.stage}>
              <Reveal variant="clip" className={styles.stageFrame}>
                {hasRealScreens || !c.sampleDemo ? (
                  <WorkShowcase desktop={desktop} mobile={mobile} />
                ) : (
                  <DemoStage hideLabel />
                )}
              </Reveal>
            </div>

            <div className={styles.body}>
              <p className={styles.lead}>{workCopy.pageLead}</p>
              <p className={styles.summary}>{c.summary}</p>
              <dl className={styles.facts}>
                <div>
                  <dt>{workCopy.factLabels.task}</dt>
                  <dd>{c.buyerTask}</dd>
                </div>
                <div>
                  <dt>{workCopy.factLabels.role}</dt>
                  <dd>{c.role}</dd>
                </div>
              </dl>
              <div className={styles.actions}>
                <Button href={previewHref(c.slug)}>{workCopy.buildLink}</Button>
                <a className="text-link" href={caseHref(c.slug)}>{workCopy.caseLink}</a>
              </div>
            </div>
          </div>

          {notes.length > 0 ? (
            <dl className={styles.notes}>
              {notes.map((n, i) => (
                <Reveal key={n.label} className={styles.note} delay={i * 80}>
                  <dt>{n.label}</dt>
                  <dd>{n.value}</dd>
                </Reveal>
              ))}
            </dl>
          ) : null}
        </div>
      </WorkViewed>
    </>
  );
}
