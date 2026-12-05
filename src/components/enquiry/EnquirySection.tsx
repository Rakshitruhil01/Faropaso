import dynamic from "next/dynamic";
import { site } from "@/content";
import { enquiryContent as c } from "@/content/enquiry";
import { getDestinationStatus } from "@/lib/enquiry/server";
import { SplitText } from "@/components/motion";
import { Reveal } from "@/components/ui";
import styles from "./EnquiryForm.module.css";

const EnquiryForm = dynamic(() => import("./EnquiryForm").then((m) => m.EnquiryForm));

/**
 * Section id="brief". Place once on the page, after the other sections.
 * Server component: decides test / live / blocked and never sends secrets to the client.
 */
export function EnquirySection() {
  const status = getDestinationStatus();
  const blocked = status.mode === "blocked";
  const email = site.contacts.emailApproved && site.contacts.email ? site.contacts.email : "";

  return (
    <section id="brief" data-tone="inverse" className={styles.section} aria-labelledby="brief-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.intro}>
          <SplitText as="h2" id="brief-title" className={styles.title} text={c.heading} mode="view" />
          <p className={styles.lead}>{site.footer.note}</p>
        </div>
        <Reveal className={styles.formWrap} delay={120}>
          {blocked ? (
            <div className={styles.fallback} role="status">
              <p>{c.fallbackPending}</p>
              {email ? (
                <p>Email us at <a href={`mailto:${email}`}>{email}</a>.</p>
              ) : null}
            </div>
          ) : (
            <EnquiryForm testMode={status.mode === "test"} fallbackEmail={email} headingId="brief-title" />
          )}
        </Reveal>
      </div>
    </section>
  );
}
