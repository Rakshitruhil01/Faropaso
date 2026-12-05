import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services } from "@/content";
import { servicePages, serviceUi, type ServicePageKey } from "@/content/pages";
import { briefHref } from "@/components/services";
import { Button, Section } from "@/components/ui";
import { PageHeader } from "../../_components/PageHeader";
import { PageCta } from "../../_components/PageCta";
import { JsonLd, breadcrumbJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";
import styles from "../../_components/pages.module.css";

export const dynamicParams = false;

const keys = Object.keys(servicePages) as ServicePageKey[];

export function generateStaticParams() {
  return keys.map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

function lookup(slug: string) {
  const key = keys.find((k) => k === slug);
  if (!key) return undefined;
  const page = servicePages[key];
  const service = services.find((s) => s.slug === page.serviceSlug);
  return service ? { key, page, service } : undefined;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = lookup((await params).slug);
  if (!found) return { title: "Page not found", robots: { index: false, follow: false } };
  return pageMetadata(found.page.path, found.page.title, found.page.description);
}

function List({ title, items }: { title: string; items: readonly string[] }) {
  return (
    <div className={styles.col}>
      <h3 className={styles.h3}>{title}</h3>
      <ul className={styles.list}>{items.map((i) => <li key={i}>{i}</li>)}</ul>
    </div>
  );
}

export default async function ServicePage({ params }: Props) {
  const found = lookup((await params).slug);
  if (!found) notFound();
  const { key, page, service } = found;
  const other = servicePages[keys.find((k) => k !== key) ?? key];
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/#services" },
          { name: page.title, path: page.path },
        ])}
      />
      <JsonLd data={serviceJsonLd(service, page.description, page.path)} />
      <PageHeader eyebrow="Service" title={page.title} lead={page.lead}>
        <div className={styles.actions}>
          <Button href={briefHref(service.enquiryType)}>{serviceUi.cta}</Button>
        </div>
      </PageHeader>

      <Section variant="raised" labelledBy="fit-title">
        <div className={styles.block}>
          <h2 id="fit-title" className={styles.h2}>{page.fitTitle}</h2>
          <ul className={styles.list}>{page.fit.map((f) => <li key={f}>{f}</li>)}</ul>
          <p className={styles.text}>{service.audience} {service.summary}</p>
        </div>
      </Section>

      <Section labelledBy="scope-title">
        <div className={styles.block}>
          <h2 id="scope-title" className={styles.h2}>{page.scopeTitle}</h2>
          <p className={styles.text}>{page.scope}</p>
          <div className={styles.cols}>
            <List title={serviceUi.inputs} items={service.inputs} />
            <List title={serviceUi.deliverables} items={service.deliverables} />
            <List title={serviceUi.estimateFactors} items={service.estimateFactors} />
            <List title={serviceUi.exclusions} items={service.exclusions} />
          </div>
          <p className={styles.text}>{serviceUi.pricing}</p>
          <p className={styles.text}>{serviceUi.noDesign}</p>
          <p>
            <Link className="text-link" href={other.path}>{serviceUi.other}: {other.title}</Link>
          </p>
        </div>
      </Section>

      <PageCta href={briefHref(service.enquiryType)} />
    </>
  );
}
