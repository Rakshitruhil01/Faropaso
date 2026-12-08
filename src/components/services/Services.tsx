import Image from "next/image";
import Link from "next/link";
import { offers } from "@/content/offers";
import { Eyebrow, Reveal, Section } from "@/components/ui";
import { briefHref, servicesCopy } from "./copy";
import styles from "./Services.module.css";

const TICK = (
  <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d="m4.5 10.5 3.5 3.5 7.5-8" />
  </svg>
);

/** Eight services as image cards. Look first, read second: picture, name, the buyer's words, three takeaways, one action. */
export function Services() {
  return (
    <Section id={servicesCopy.id} labelledBy="services-title">
      <header className={styles.head}>
        <Eyebrow>Services</Eyebrow>
        <h1 id="services-title" className={styles.title}>{servicesCopy.title}</h1>
        <p className={styles.intro}>{servicesCopy.intro}</p>
      </header>

      <div className={styles.cards}>
        {offers.map((o, i) => (
          <Reveal key={o.id} as="article" delay={(i % 4) * 90} className={styles.card}>
            <div className={styles.media}>
              <Image
                src={o.image}
                alt={o.alt}
                fill
                sizes="(min-width: 75rem) 22vw, (min-width: 40rem) 45vw, 92vw"
                className={styles.img}
                priority={i < 2}
              />
              <span className={styles.num} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <h2 id={o.id} className={styles.cardTitle}>
              {o.detail ? <Link className={styles.anchor} href={o.detail}>{o.title}</Link> : o.title}
            </h2>
            <p className={styles.request}>“{o.request}”</p>
            <p className={styles.summary}>{o.delivers}</p>
            <ul className={styles.points}>
              {o.points.map((p) => (
                <li key={p}><span className={styles.tick}>{TICK}</span>{p}</li>
              ))}
            </ul>
            <Link className={styles.cta} href={briefHref(o.type)} aria-label={`${o.cta}: ${o.title}`}>
              {o.cta}
              <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                <path d="M4 10h12M11 5l5 5-5 5" />
              </svg>
            </Link>
          </Reveal>
        ))}
      </div>

      <p className={styles.note}>{servicesCopy.noDesignNote}</p>
    </Section>
  );
}
