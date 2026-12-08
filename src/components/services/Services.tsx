import Image from "next/image";
import Link from "next/link";
import { offers } from "@/content/offers";
import { site } from "@/content";
import { Eyebrow, Section } from "@/components/ui";
import { briefHref, servicesCopy } from "./copy";
import { ServicesRail } from "./ServicesRail";
import styles from "./Services.module.css";

const ARROW = (
  <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d="M4 10h12M11 5l5 5-5 5" />
  </svg>
);

/** Eight services in one row, then a contact card. Picture, name, the buyer's words, one line, one action. */
export function Services() {
  const head = (
    <header className={`container ${styles.head}`}>
      <Eyebrow>Services</Eyebrow>
      <h1 id="services-title" className={styles.title}>{servicesCopy.title}</h1>
      <p className={styles.intro}>{servicesCopy.intro}</p>
    </header>
  );

  return (
    <Section id={servicesCopy.id} labelledBy="services-title" contained={false} className={styles.section}>
      <ServicesRail head={head}>
        {offers.map((o, i) => (
          <article key={o.id} className={styles.card}>
            <div className={styles.media}>
              <Image
                src={o.image}
                alt={o.alt}
                fill
                sizes="(min-width: 64em) 30rem, 85vw"
                className={styles.img}
                priority={i < 2}
              />
            </div>
            <div className={styles.body}>
              <h2 id={o.id} className={styles.cardTitle}>
                {o.detail ? <Link className={styles.anchor} href={o.detail}>{o.title}</Link> : o.title}
              </h2>
              <p className={styles.request}>“{o.request}”</p>
              <p className={styles.summary}>{o.delivers}</p>
              <Link className={styles.cta} href={briefHref(o.type)} aria-label={`${o.cta}: ${o.title}`}>
                {o.cta}
                {ARROW}
              </Link>
            </div>
          </article>
        ))}

        <article className={`${styles.card} ${styles.contact}`} data-tone="inverse">
          <div className={styles.media}>
            <Image src="/services/contact.jpg" alt="Two people talking through a project at a table" fill sizes="(min-width: 64em) 30rem, 85vw" className={styles.img} />
          </div>
          <div className={styles.body}>
            <h2 className={styles.cardTitle}>Not sure which one fits?</h2>
            <p className={styles.summary}>Tell us what you’re launching. We’ll point you to the right one.</p>
            <Link className={styles.cta} href={site.cta.href}>
              {site.cta.label}
              {ARROW}
            </Link>
          </div>
        </article>
      </ServicesRail>

      <p className={`container ${styles.note}`}>{servicesCopy.noDesignNote}</p>
    </Section>
  );
}
