import { stockMedia } from "@/content/media";
import { Photo } from "@/components/media";
import Link from "next/link";
import { services, type Service } from "@/content/services";
import { servicesUi } from "@/content/services";
import { Button, Eyebrow, Reveal, Section } from "@/components/ui";
import { servicesCopy, briefHref } from "./copy";
import { ServiceIcon } from "./ServiceIcon";
import { ServiceTabs } from "./ServiceTabs";
import styles from "./Services.module.css";

const additionalServices = [
  {
    title: "Campaign landing pages",
    summary: "Give each campaign a focused page for signups, registrations or demo requests.",
    photo: stockMedia.studioReview,
    action: "Plan a campaign",
    href: "/talk",
  },
  {
    title: "Figma-to-code development",
    summary: "Turn approved designs into responsive pages your team can review on staging.",
    photo: stockMedia.studioBuild,
    action: "Share your design",
    href: "/talk?type=agency-implementation",
  },
  {
    title: "Website redesign",
    summary: "Rework an existing site around your current offer and the buyers you want to reach.",
    photo: stockMedia.studioDesign,
    action: "Discuss a redesign",
    href: "/talk",
  },
  {
    title: "Pricing & comparison pages",
    summary: "Help visitors compare plans, evaluate alternatives and find their use case.",
    photo: stockMedia.processWall,
    action: "Plan a page",
    href: "/talk",
  },
  {
    title: "Resource hubs & customer stories",
    summary: "Publish guides and customer stories with reusable page templates your editors can manage.",
    photo: stockMedia.workDesk,
    action: "Plan your library",
    href: "/talk",
  },
  {
    title: "Ongoing website support",
    summary: "Agree on a regular scope for new campaign pages, product updates and website fixes.",
    photo: stockMedia.aboutDesk,
    action: "Discuss support",
    href: "/talk",
  },
];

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

      <div className={styles.photoGrid}>
        {additionalServices.map(({ title, summary, photo, action, href }) => (
          <article className={styles.photoCard} key={title}>
            <Photo item={photo} ratio="2 / 1" sizes="(min-width: 64rem) 30vw, (min-width: 44rem) 45vw, 100vw" />
            <div className={styles.photoCopy}>
              <h3 className={styles.cardTitle}>{title}</h3>
              <p className={styles.summary}>{summary}</p>
              <Link className="text-link" href={href}>{action}</Link>
            </div>
          </article>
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
