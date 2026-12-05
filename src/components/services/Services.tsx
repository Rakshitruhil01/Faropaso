import Link from "next/link";
import { services, type Service } from "@/content/services";
import { servicesUi } from "@/content/services";
import { Button, Eyebrow, Reveal, Section } from "@/components/ui";
import { servicesCopy, briefHref } from "./copy";
import { ServiceIcon } from "./ServiceIcon";
import { ServiceTabs } from "./ServiceTabs";
import styles from "./Services.module.css";

const T = servicesUi.tabs;

function showPrice(s: Service): s is Service & { publicPrice: string } {
  return s.priceVisibility === "visible" && !!s.publicPrice;
}

export function Services() {
  return (
    <Section id={servicesCopy.id} labelledBy="services-title">
      <header className={styles.head}>
        <Eyebrow>Services</Eyebrow>
        <h2 id="services-title" className={styles.title}>{servicesCopy.title}</h2>
        <p className={styles.intro}>{servicesCopy.intro}</p>
      </header>

      <div className={styles.cards}>
        {services.map((s, i) => (
          <Reveal key={s.slug} as="article" delay={i * 80} className={styles.card}>
            <div id={s.slug} className={styles.cardAnchor} />
            <div className={styles.icon}><ServiceIcon slug={s.slug} /></div>
            <h3 id={`${s.slug}-title`} className={styles.cardTitle}>
              <a className={styles.anchor} href={`#${s.slug}`}>{s.title}</a>
            </h3>
            <p className={styles.summary}>{s.summary}</p>
            <p className={styles.audience}><span className={styles.label}>{servicesCopy.labels.audience}</span> {s.audience}</p>
            {showPrice(s) && <p className={styles.price}>{s.publicPrice}</p>}
            <ServiceTabs
              label={`${servicesUi.tabsLabel}: ${s.title}`}
              tabs={[
                { key: "inputs", label: T.inputs, items: s.inputs },
                { key: "deliverables", label: T.deliverables, items: s.deliverables },
                { key: "estimateFactors", label: T.estimateFactors, items: s.estimateFactors },
              ]}
            />
            <Button href={briefHref(s.enquiryType)}>{servicesCopy.cta}</Button>
          </Reveal>
        ))}
      </div>

      <div className={styles.routes}>
        <Link className="text-link" href={briefHref(servicesCopy.briefLinks.figma.type)}>{servicesCopy.briefLinks.figma.label}</Link>
        <Link className="text-link" href={briefHref(servicesCopy.briefLinks.launch.type)}>{servicesCopy.briefLinks.launch.label}</Link>
        <p className={styles.note}>{servicesCopy.noDesignNote}</p>
      </div>
    </Section>
  );
}
