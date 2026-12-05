import Link from "next/link";
import { site, media, stockMedia, isPublishable } from "@/content";
import { heroContent } from "@/content/hero";
import { hasVisibleWork } from "@/components/work";
import { Media, Photo } from "@/components/media";
import { DemoStage } from "@/components/demo";
import { Button, Eyebrow, Reveal } from "@/components/ui";
import { Magnetic, SplitText } from "@/components/motion";
import styles from "./Hero.module.css";

type StockKey = keyof typeof stockMedia;

export function Hero() {
  const desktop = media[heroContent.media.desktop];
  const mobile = media[heroContent.media.mobile];
  // Real approved screenshots replace the code-drawn demo as soon as they are published in media.ts.
  const hasReal = isPublishable(desktop) || isPublishable(mobile);
  const { studio, standards } = heroContent;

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
            {hasVisibleWork() && (
              <Link className="text-link" href={site.secondaryCta.href}>{site.secondaryCta.label}</Link>
            )}
          </div>
          <p className={styles.paths}>
            <Link className="text-link" href={heroContent.audienceCards[0].href}>{heroContent.audienceCards[0].title}</Link>
            <span aria-hidden="true">·</span>
            <Link className="text-link" href={heroContent.audienceCards[1].href}>{heroContent.audienceCards[1].title}</Link>
          </p>
        </div>

        <div className={styles.visual}>
          {hasReal ? (
            <div className={styles.real} role="group" aria-label={heroContent.visualLabel}>
              <Media item={desktop} priority sizes="(min-width: 64rem) 55vw, 100vw" className={styles.realDesktop} />
              <Media item={mobile} priority frame="phone" sizes="(min-width: 64rem) 12rem, 40vw" className={styles.realPhone} />
            </div>
          ) : (
            <DemoStage />
          )}
        </div>
      </div>
    </section>

    <section className={styles.proofBand} data-tone="inverse" aria-labelledby="standards-title">
      <div className="container">
        <h2 id="standards-title" className="visually-hidden">{standards.eyebrow}</h2>
        <ul className={styles.metricsGrid}>
          {standards.metrics.map((m, i) => (
            <Reveal key={m.label} as="li" delay={i * 80} className={styles.metricCard}>
              <p className={styles.metricValue}>{m.value}</p>
              <p className={styles.metricLabel}>{m.label}</p>
            </Reveal>
          ))}
        </ul>
        <div className={styles.marquee}>
          <ul className={styles.marqueeTrack}>
            {[...standards.ticker, ...standards.ticker].map((t, i) => (
              <li key={`${t}-${i}`} className={styles.marqueeItem} aria-hidden={i >= standards.ticker.length || undefined}>
                <span className={styles.marqueeDot} aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>

    <section className={`container ${styles.studioBand}`} aria-labelledby="studio-title">
      <h2 id="studio-title" className={styles.studioLabel}>{studio.label}</h2>
      <ol className={styles.studioList}>
        {studio.items.map((it, i) => (
          <Reveal key={it.step} as="li" delay={i * 90} className={styles.studioItem}>
            <Photo item={stockMedia[it.media as StockKey]} ratio="4 / 3" className={styles.studioPhoto} sizes="(min-width: 64rem) 26vw, (min-width: 40rem) 45vw, 100vw" />
            <p className={styles.studioStep}>{it.step}</p>
            <h3 className={styles.studioTitle}>{it.title}</h3>
            <p className={styles.studioText}>{it.text}</p>
          </Reveal>
        ))}
      </ol>
    </section>
    </>
  );
}
