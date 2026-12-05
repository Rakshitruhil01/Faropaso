import Link from "next/link";
import { Eyebrow, Reveal, Section } from "@/components/ui";
import { faqCopy, faqItems, type FaqItem } from "@/content/faq";
import { FaqAccordion } from "./FaqAccordion";
import styles from "./Faq.module.css";

/** FAQ section (id `faq`). Pass `items` to show a subset, e.g. the first few on the home page, and `moreHref` to link to the rest. */
export function Faq({ items = faqItems, headingLevel = 2, moreHref }: { items?: FaqItem[]; headingLevel?: 2 | 3; moreHref?: string }) {
  const Heading = `h${headingLevel}` as "h2" | "h3";
  const itemLevel = (headingLevel + 1) as 3 | 4;
  return (
    <Section variant="canvas" id={faqCopy.id} labelledBy="faq-title">
      <div className={styles.layout}>
        <Reveal className={styles.head}>
          <Eyebrow>{faqCopy.eyebrow}</Eyebrow>
          <Heading id="faq-title" className={styles.title}>{faqCopy.title}</Heading>
          <p className={styles.lead}>{faqCopy.intro}</p>
          {moreHref && items.length < faqItems.length && (
            <Link className="text-link" href={moreHref}>See all {faqItems.length} questions</Link>
          )}
        </Reveal>
        <Reveal delay={120}>
          <FaqAccordion items={items} headingLevel={itemLevel} />
        </Reveal>
      </div>
    </Section>
  );
}
