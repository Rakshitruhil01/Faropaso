import { engagementPage as p } from "@/content/pages";
import { Section } from "@/components/ui";
import { PageHeader } from "../_components/PageHeader";
import { PageCta } from "../_components/PageCta";
import { pageMetadata } from "@/lib/seo";
import styles from "../_components/pages.module.css";

export const metadata = pageMetadata("/engagement", p.title, p.description);

export default function EngagementPage() {
  return (
    <>
      <PageHeader eyebrow="Engagement" title={p.title} lead={p.lead} />

      <Section variant="raised" labelledBy="supplied-title">
        <div className={styles.cols}>
          <div className={styles.block}>
            <h2 id="supplied-title" className={styles.h2}>{p.supplied.title}</h2>
            <p className={styles.text}>{p.supplied.intro}</p>
            <ul className={styles.list}>{p.supplied.items.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
          <div className={styles.block}>
            <h2 className={styles.h2}>{p.included.title}</h2>
            <ul className={styles.list}>{p.included.items.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        </div>
      </Section>

      <Section labelledBy="flow-title">
        <div className={styles.block}>
          <h2 id="flow-title" className={styles.h2}>{p.flow.title}</h2>
          <ol className={styles.steps}>
            {p.flow.steps.map((s) => (
              <li key={s.title}>
                <h3 className={styles.h3}>{s.title}</h3>
                <p className={styles.text}>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section variant="sunk" labelledBy="more-title">
        <div className={styles.prose}>
          <section>
            <h2 id="more-title" className={styles.h2}>{p.timing.title}</h2>
            <p className={styles.text}>{p.timing.body}</p>
          </section>
          <section>
            <h2 className={styles.h2}>{p.extra.title}</h2>
            <p className={styles.text}>{p.extra.body}</p>
            <p className={styles.text}>{p.pricing}</p>
          </section>
          <section>
            <h2 className={styles.h2}>{p.agencies.title}</h2>
            <p className={styles.text}>{p.agencies.body}</p>
          </section>
        </div>
      </Section>

      <PageCta />
    </>
  );
}
