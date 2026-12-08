import { stockMedia } from "@/content";
import { demoContent } from "@/content/demo";
import { workCopy } from "@/content/work";
import { BrowserFrame, DemoMock, PhoneFrame } from "@/components/demo";
import { Photo } from "@/components/media";
import { Button, Eyebrow, Reveal } from "@/components/ui";
import { caseHref, caseLabel, getVisibleWork, resolveMedia } from "./lib";
import { WorkShowcase } from "./WorkShowcase";
import { WorkViewed } from "./WorkTracking";
import styles from "./work.module.css";

/** The selected work page body: a page header, one case laid out as a review sheet, and notes. Renders nothing when no visible work exists. */
export function SelectedWork() {
  const items = getVisibleWork();
  if (items.length === 0) return null;
  const [c] = items; // one strong example is enough; add more only with distinct evidence
  const label = caseLabel(c);
  const desktop = resolveMedia(c.assets.desktop);
  const mobile = resolveMedia(c.assets.mobile);
  const hasRealScreens = !!(desktop?.src || mobile?.src);
  const sample = demoContent.sites[0];

  const notes: { label: string; value: string }[] = [];
  if (c.audience) notes.push({ label: workCopy.noteLabels.audience, value: c.audience });
  if (c.constraint) notes.push({ label: workCopy.noteLabels.constraint, value: c.constraint });
  if (c.decision) notes.push({ label: workCopy.decisionLabel, value: c.decision.title });

  return (
    <>
      <header className={`container ${styles.pageHead}`}>
        <Eyebrow>{workCopy.eyebrow}</Eyebrow>
        <h1 className={styles.pageTitle}>{workCopy.pageTitle}</h1>
        <p className={styles.pageLead}>{workCopy.pageLead}</p>
      </header>

      <WorkViewed slug={c.slug} id="work" className={styles.band} labelledBy="work-title">
        <div className="container">
          <div className={styles.sheet}>
            <Reveal className={styles.copy}>
              {label && <p className={styles.badge}>{label}</p>}
              <h2 id="work-title" className={styles.title}>{c.title}</h2>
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
                <Button href={caseHref(c.slug)}>{workCopy.buildLink}</Button>
              </div>
            </Reveal>

            <div className={styles.stage}>
              <p className={styles.stageBar}>
                <span className={styles.stageLabel}>
                  <span className={styles.stageDot} aria-hidden="true" />
                  {workCopy.stageLabel}
                </span>
                <span>{workCopy.stageDevices}</span>
              </p>
              <Reveal variant="clip" className={styles.stageFrame}>
                {hasRealScreens || !c.sampleDemo ? (
                  <WorkShowcase desktop={desktop} mobile={mobile} />
                ) : (
                  <div className={styles.scene}>
                    <Photo item={stockMedia.workDesk} ratio="5 / 4" className={styles.sceneBg} sizes="(min-width: 64rem) 55vw, 100vw" />
                    <div className={styles.sceneScreens}>
                      <BrowserFrame title={demoContent.frameTitles.saas} label={demoContent.alt.saas} className={styles.sceneBrowser}>
                        <DemoMock site={sample} />
                      </BrowserFrame>
                      <PhoneFrame label={demoContent.alt.saas} className={styles.scenePhone}>
                        <DemoMock site={sample} compact />
                      </PhoneFrame>
                    </div>
                  </div>
                )}
              </Reveal>
              {!hasRealScreens && c.sampleDemo ? <p className={styles.sceneNote}>{demoContent.note}</p> : null}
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
