import { site } from "@/content/site";
import { homeContent as c } from "@/content/home";
import { enquiryContent } from "@/content/enquiry";
import { getDestinationStatus } from "@/lib/enquiry/server";
import { Dot, vars } from "./parts";
import { OndaContactForm } from "./OndaContactForm";

/** Violet contact field. Server component: decides test / live / blocked and never sends secrets to the client. */
export function OndaContact() {
  const status = getDestinationStatus();
  const blocked = status.mode === "blocked";
  const email = site.contacts.emailApproved && site.contacts.email ? site.contacts.email : "";
  const heading = enquiryContent.heading;

  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <h2 className="m-text-3 contact__title" id="contact-title" style={vars({ "--len": heading.length })}>
        <span className="contact__voice">{heading}</span>
        <Dot />
      </h2>
      <div className="contact__grid">
        <div className="contact__info">
          <p className="m-text-5 contact__lead">{c.contact.lead}</p>
          {email ? (
            <a className="contact__mail" href={`mailto:${email}`}><span>{email}</span></a>
          ) : null}
          <dl className="contact__places">
            {c.contact.audiences.map((a) => (
              <div key={a.name}>
                <dt className="m-text-7">{a.name}</dt>
                <dd className="m-text">{a.text}</dd>
              </div>
            ))}
          </dl>
        </div>
        {blocked ? (
          <div className="contact__form m-surface" role="status">
            <p className="m-text">{enquiryContent.fallbackPending}</p>
            {email ? <p className="m-text">Email us at <a href={`mailto:${email}`}>{email}</a>.</p> : null}
          </div>
        ) : (
          <OndaContactForm testMode={status.mode === "test"} />
        )}
      </div>
    </section>
  );
}
