import dynamic from "next/dynamic";
import { site } from "@/content";
import { enquiryContent as c } from "@/content/enquiry";
import { getDestinationStatus } from "@/lib/enquiry/server";
import { hasVisibleWork } from "@/components/work";
import { SplitText } from "@/components/motion";
import { Eyebrow, Reveal } from "@/components/ui";
import styles from "./EnquiryForm.module.css";

const EnquiryForm = dynamic(() => import("./EnquiryForm").then((m) => m.EnquiryForm));

/**
 * The brief, on /talk. Server component: decides test / live / blocked and never sends secrets to the client.
 * Layout: intro and "what happens next" on the left, the form on the right (stacked on small screens).
 */
export function EnquirySection() {
  const status = getDestinationStatus();
  const blocked = status.mode === "blocked";
  const email = site.contacts.emailApproved && site.contacts.email ? site.contacts.email : "";
  const s = c.success;

  return (
    <section className={styles.section} aria-labelledby="talk-title">
      <div className={`container ${styles.page}`}>
        <div className={styles.intro}>
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <SplitText as="h1" id="talk-title" className={styles.title} text={c.heading} />
          <p className={styles.lead}>{c.lead}</p>
        </div>

        <Reveal className={styles.formWrap} delay={80}>
          {blocked ? (
            <div className={styles.fallback} role="status">
              <p>{c.fallbackPending}</p>
              {email ? (
                <p>Email us at <a href={`mailto:${email}`}>{email}</a>.</p>
              ) : null}
            </div>
          ) : (
            <EnquiryForm
              testMode={status.mode === "test"}
              fallbackEmail={email}
              headingId="talk-title"
              showWork={hasVisibleWork()}
            />
          )}
        </Reveal>

        <aside className={styles.steps} aria-labelledby="talk-next">
          <h2 id="talk-next" className={styles.stepsTitle}>{s.nextHeading}</h2>
          <ol className={styles.timeline}>
            {s.next.map((item) => (
              <li key={item.title} className={styles.timelineItem}>
                <span className={styles.timelineTitleText}>{item.title}</span>
                <span className={styles.hint}>{item.body}</span>
              </li>
            ))}
          </ol>
          <p className={styles.hint}>{s.timingNote}</p>
        </aside>
      </div>
    </section>
  );
}
