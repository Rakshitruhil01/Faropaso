import Link from "next/link";
import { Eyebrow, Reveal, Section } from "@/components/ui";
import { faqCopy, faqItems, type FaqItem } from "@/content/faq";
import { FaqAccordion } from "./FaqAccordion";
import styles from "./Faq.module.css";

/** FAQ section (id `faq`). Pass `items` to show a subset, e.g. the first few on the home page, and `moreHref` to link to the rest. */
export function Faq({ items = faqItems, headingLevel = 2, moreHref, bare = false }: { items?: FaqItem[]; headingLevel?: 2 | 3; moreHref?: string; bare?: boolean }) {
  const Heading = `h${headingLevel}` as "h2" | "h3";
  const itemLevel = (headingLevel + 1) as 3 | 4;
  return (
    <Section variant="canvas" id={faqCopy.id} labelledBy="faq-title">
      <div className={bare ? undefined : styles.layout}>
        {bare ? <Heading id="faq-title" className="visually-hidden">{faqCopy.title}</Heading> : (
        <Reveal className={styles.head}>
          <Eyebrow>{faqCopy.eyebrow}</Eyebrow>
          <Heading id="faq-title" className={styles.title}>{faqCopy.title}</Heading>
          <p className={styles.lead}>{faqCopy.intro}</p>
          {moreHref && items.length < faqItems.length && (
            <Link className="text-link" href={moreHref}>Read all {faqItems.length} answers</Link>
          )}
        </Reveal>
        )}
        <Reveal delay={120}>
          <FaqAccordion items={items} headingLevel={itemLevel} />
        </Reveal>
      </div>
    </Section>
  );
}
