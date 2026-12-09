import { stockMedia } from "@/content";
import { Team } from "@/components/team";
import { Photo } from "@/components/media";
import { aboutPage } from "@/content/pages";
import { Section } from "@/components/ui";
import { PageHeader } from "../_components/PageHeader";
import { PageCta } from "../_components/PageCta";
import { pageMetadata } from "@/lib/seo";
import styles from "../_components/pages.module.css";

export const metadata = pageMetadata("/about", "About", aboutPage.description);

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About" title={aboutPage.title} lead={aboutPage.lead} />

      <div className="container" style={{ paddingBottom: "var(--space-8)" }}>
        <Photo item={stockMedia.aboutDesk} ratio="21 / 9" priority sizes="(min-width: 76rem) 76rem, 100vw" />
      </div>

      <Team />

      <Section variant="sunk" labelledBy="focus-title">
        <div className={styles.prose}>
          <section>
            <h2 id="focus-title" className={styles.h2}>{aboutPage.focus.title}</h2>
            <p className={styles.text}>{aboutPage.focus.body}</p>
          </section>
          <section>
            <h2 className={styles.h2}>{aboutPage.name.title}</h2>
            <p className={styles.text}>{aboutPage.name.body}</p>
          </section>
        </div>
      </Section>

      <PageCta />
    </>
  );
}
