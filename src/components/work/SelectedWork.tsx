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

/** Selected work block (id="work"). Renders nothing when no visible work exists (production: only approved cases). */
export function SelectedWork() {
  const items = getVisibleWork();
  if (items.length === 0) return null;
  const [c] = items; // one strong example is enough; add more only with distinct evidence
  const label = caseLabel(c);
  const desktop = resolveMedia(c.assets.desktop);
  const mobile = resolveMedia(c.assets.mobile);
  const hasRealScreens = !!(desktop?.src || mobile?.src);
  const sample = demoContent.sites[0];

  return (
    <WorkViewed slug={c.slug} id="work" className={styles.band} tone="inverse" labelledBy="work-title">
      <div className="container">
        <Eyebrow>{workCopy.eyebrow}</Eyebrow>
        <div className={styles.grid}>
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
          <Reveal variant="clip" className={styles.visual}>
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
              <p className={styles.sceneNote}>{demoContent.note}</p>
            </div>
          )}
          </Reveal>
        </div>
      </div>
    </WorkViewed>
  );
}
