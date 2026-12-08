import { Button, Eyebrow, Reveal, Section } from "@/components/ui";
import styles from "./EnquiryForm.module.css";

/** Homepage close. The form itself lives on /talk. */
export function TalkClose() {
  return (
    <Section variant="band" labelledBy="talk-title">
      <Reveal className={styles.close}>
        <Eyebrow>Next step</Eyebrow>
        <h2 id="talk-title" className={styles.closeTitle}>Tell us what you’re launching.</h2>
        <p className={styles.closeLead}>A short form. Name, email, and a few sentences. We reply with the next step.</p>
        <Button href="/talk" size="lg">Start your brief</Button>
      </Reveal>
    </Section>
  );
}
