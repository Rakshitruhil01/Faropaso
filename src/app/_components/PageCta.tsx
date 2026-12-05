import { site } from "@/content";
import { pageCta } from "@/content/pages";
import { Button, Reveal, Section } from "@/components/ui";
import styles from "./pages.module.css";

/** Closing call to action for the extra pages. Same CTA and destination as everywhere else. */
export function PageCta({ href = site.cta.href, label = site.cta.label }: { href?: string; label?: string }) {
  return (
    <Section variant="accent" labelledBy="page-cta-title">
      <Reveal className={styles.cta}>
        <h2 id="page-cta-title" className={styles.ctaTitle}>{pageCta.title}</h2>
        <p className={styles.ctaBody}>{pageCta.body}</p>
        <Button href={href} size="lg">{label}</Button>
      </Reveal>
    </Section>
  );
}
