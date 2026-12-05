import { privacyPage as p, legalCommon as c } from "@/content/pages";
import { Section } from "@/components/ui";
import { PageHeader } from "../_components/PageHeader";
import { pageMetadata } from "@/lib/seo";
import styles from "../_components/pages.module.css";

export const metadata = pageMetadata("/privacy", p.title, p.description);

export default function Page() {
  return (
    <>
      <PageHeader title={p.title} lead={p.lead} badge={c.draftBadge} />
      <Section variant="raised">
        <div className={styles.prose}>
          <section role="note" aria-labelledby="notice-title">
            <h2 id="notice-title" className={styles.h3}>{c.draftBadge}</h2>
            <p className={styles.text}>{c.draftNotice}</p>
          </section>
        </div>
      </Section>
      <Section>
        <div className={styles.prose}>
          {p.sections.map((s) => (
            <section key={s.heading}>
              <h2 className={styles.h2}>{s.heading}</h2>
              {s.body.map((b) => <p key={b} className={styles.text}>{b}</p>)}
            </section>
          ))}
          <p className={styles.code}>{c.updated} {c.contact}</p>
        </div>
      </Section>
    </>
  );
}
