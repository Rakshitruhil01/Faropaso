import { Eyebrow, Reveal, Section } from "@/components/ui";
import { teamCopy } from "@/content/team";
import styles from "./Team.module.css";

/** Studio team by discipline (id="team"). Headline level is configurable for reuse on /about. */
export function Team({ headingLevel = 2 }: { headingLevel?: 2 | 3 }) {
  const Heading = `h${headingLevel}` as "h2" | "h3";
  const Item = `h${headingLevel + 1}` as "h3" | "h4";
  return (
    <Section variant="raised" id={teamCopy.id} labelledBy="team-title">
      <Reveal className={styles.head}>
        <Eyebrow>{teamCopy.eyebrow}</Eyebrow>
        <Heading id="team-title" className={styles.title}>{teamCopy.title}</Heading>
        <p className={styles.intro}>{teamCopy.intro}</p>
      </Reveal>
      <ul className={styles.grid}>
        {teamCopy.disciplines.map((d, i) => (
          <Reveal key={d.key} as="li" delay={i * 90} className={styles.item}>
            <div className={styles.card}>
              <span className={styles.index} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <Item className={styles.cardTitle}>{d.title}</Item>
              <p className={styles.body}>{d.body}</p>
              <ul className={styles.owns} aria-label={`${d.title} responsibilities`}>
                {d.owns.map((o) => <li key={o}>{o}</li>)}
              </ul>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
