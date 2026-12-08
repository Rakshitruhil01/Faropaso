import Link from "next/link";
import { site, media, isPublishable } from "@/content";
import { heroContent } from "@/content/hero";
import { getVisibleWork, previewHref } from "@/components/work";
import { Media } from "@/components/media";
import { DemoStage } from "@/components/demo";
import { HeroVisual } from "./HeroVisual";
import { Button, Eyebrow } from "@/components/ui";
import { Magnetic, SplitText } from "@/components/motion";
import styles from "./Hero.module.css";

export function Hero() {
  const desktop = media[heroContent.media.desktop];
  const mobile = media[heroContent.media.mobile];
  // Real approved screenshots replace the code-drawn demo as soon as they are published in media.ts.
  const hasReal = isPublishable(desktop) || isPublishable(mobile);
  const { standards } = heroContent;
  const [firstCase] = getVisibleWork();
  const proofHref = firstCase ? previewHref(firstCase.slug) : site.secondaryCta.href;

  return (
    <>
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <Eyebrow className={styles.eyebrowIn}>{heroContent.eyebrow}</Eyebrow>
          <SplitText as="h1" id="hero-title" className={styles.title} text={site.hero.title} delay={150} />
          <p className={styles.support}>{site.hero.support}</p>
          <div className={styles.actions}>
            <Magnetic><Button href={site.cta.href} size="lg">{site.cta.label}</Button></Magnetic>
            {firstCase && (
              <Link className="text-link" href={proofHref}>{site.secondaryCta.label}</Link>
            )}
          </div>
        </div>

        <div className={styles.visual}>
          {hasReal ? (
            <div className={styles.real} role="group" aria-label={heroContent.visualLabel}>
              <Media item={desktop} priority sizes="(min-width: 64rem) 55vw, 100vw" className={styles.realDesktop} />
              <Media item={mobile} priority frame="phone" sizes="(min-width: 64rem) 12rem, 40vw" className={styles.realPhone} />
            </div>
          ) : (
            <HeroVisual fallback={<DemoStage />} label="Three printed panels turn to reveal a Tidemark sample website as you scroll." />
          )}
        </div>
      </div>
    </section>

    <section className={styles.proofBand} data-tone="inverse" aria-labelledby="standards-title">
      <div className="container">
        <h2 id="standards-title" className="visually-hidden">{standards.eyebrow}</h2>
        <div className={styles.proofGrid}>
          <div className={styles.proofTiming}>
            <p className={styles.proofLabel}>{standards.timing.label}</p>
            <p className={styles.metricValue}>{standards.timing.value}</p>
            <p className={styles.metricLabel}>{standards.timing.text}</p>
          </div>
          <div className={styles.proofStandards}>
            <p className={styles.proofLabel}>{standards.build.label}</p>
            <ul className={styles.proofList}>
              {standards.build.items.map((it) => <li key={it}>{it}</li>)}
            </ul>
          </div>
          <div className={styles.proofRevisions}>
            <p className={styles.proofLabel}>{standards.revisions.label}</p>
            <p className={styles.proofText}>{standards.revisions.text}</p>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}