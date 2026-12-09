import { stockMedia } from "@/content";
import { Photo } from "@/components/media";
import { site } from "@/content";
import { Button, Eyebrow, Reveal, Section } from "@/components/ui";
import { processCopy } from "@/content/team";
import { ProcessScene } from "./ProcessScene";
import styles from "./Process.module.css";

/**
 * Process flow section (id="process"). Sticky overview + timing on the left,
 * connected 01-05 vertical customer journey on the right.
 */
export function Process({ scene = false }: { scene?: boolean }) {
  const { timing } = processCopy;
  if (scene) {
    return (
      <Section variant="band" id={processCopy.id} labelledBy="process-title">
        <ProcessScene
          eyebrow={processCopy.eyebrow}
          title={processCopy.title}
          steps={processCopy.steps}
        />
        <div className={styles.sceneTiming}>
          <h3 className={styles.timingTitle}>{timing.title}</h3>
          <dl className={styles.timingList}>
            {timing.items.map((it) => (
              <div key={it.label} className={styles.timingItem}>
                <dt>{it.label}</dt>
                <dd>{it.value}</dd>
              </div>
            ))}
          </dl>
          <p className={styles.timingNote}>{timing.note}</p>
          <Button href={site.cta.href} size="lg">{site.cta.label}</Button>
        </div>
      </Section>
    );
  }
return (
    <Section variant="band" id={processCopy.id} labelledBy="process-title">
      <div className={styles.layout}>
        <div className={styles.aside}>
          <Reveal>
            <Eyebrow>{processCopy.eyebrow}</Eyebrow>
            <h2 id="process-title" className={styles.title}>{processCopy.title}</h2>
            <p className={styles.lead}>{processCopy.intro}</p>
          </Reveal>

          <div className={styles.timing}>
            <h3 className={styles.timingTitle}>{timing.title}</h3>
            <dl className={styles.timingList}>
              {timing.items.map((it) => (
                <div key={it.label} className={styles.timingItem}>
                  <dt>{it.label}</dt>
                  <dd>{it.value}</dd>
                </div>
              ))}
            </dl>
            <p className={styles.timingNote}>{timing.note}</p>
          </div>

          <Photo
            item={stockMedia.processWall}
            ratio="16 / 10"
            className={styles.asidePhoto}
            sizes="(min-width: 64rem) 34vw, 100vw"
          />
        </div>

        <ol className={styles.steps}>
          {processCopy.steps.map((step, i) => (
            <Reveal key={step.label} as="li" delay={i * 90} className={styles.step}>
              <span className={styles.marker} aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className={styles.card}>
                <div className={styles.cardTop}>
                  <p className={styles.label}>
                    <span className="visually-hidden">Step {i + 1}: </span>
                    {step.label}
                  </p>
                  <p className={styles.owner}>{step.owner}</p>
                </div>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.body}>{step.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}
