import Link from "next/link";
import { site } from "@/content/site";
import { enquiryContent } from "@/content/enquiry";
import { talkContent } from "@/content/talk";
import { getDestinationStatus } from "@/lib/enquiry/server";
import { Dot } from "../parts";
import { LogoMark } from "../LogoMark";
import { TalkFeed } from "./TalkFeed";
import { TalkForm } from "./TalkForm";

/**
 * The contact route in the Onda design: a dark stage with a moving light background, a slow belt of comments
 * behind the page and the form on a white card on the right. There is deliberately no site footer here: the
 * page has one job. Server component: decides test / live / blocked and never sends secrets to the client.
 */
export function TalkPage() {
  const status = getDestinationStatus();
  const blocked = status.mode === "blocked";
  const email = site.contacts.emailApproved && site.contacts.email ? site.contacts.email : "";

  return (
    <>
      <a className="skip" href="#talk-form">{talkContent.skip}</a>
      <div className="tk">
        <div className="tk__bg" aria-hidden="true">
          <span className="tk__beam tk__beam--a" />
          <span className="tk__beam tk__beam--b" />
          <span className="tk__beam tk__beam--c" />
          <span className="tk__orb tk__orb--a" />
          <span className="tk__orb tk__orb--b" />
          <span className="tk__grid" />
        </div>

        <header className="tk__top">
          <Link className="tk__brand" href="/" aria-label={`${site.brand.name}, back to the site`}>
            <LogoMark size={34} />
            <span className="tk__word">{site.brand.name}<Dot /></span>
          </Link>
          <span className="tk__rule" aria-hidden="true" />
          {email ? (
            <p className="tk__mail">
              <span>{talkContent.directMail}</span>
              <a href={`mailto:${email}`}>{email}</a>
            </p>
          ) : (
            <Link className="tk__back" href="/">
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M14 8H3M7 3.5 2.5 8 7 12.5" /></svg>
              {talkContent.backHome}
            </Link>
          )}
        </header>

        <TalkFeed />

        <main className="tk__main" id="main">
          <section className="tk-form" id="talk-form" aria-labelledby="talk-title">
            {blocked ? (
              <div className="tf" role="status">
                <h1 className="tf__title" id="talk-title">{talkContent.heading}</h1>
                <p className="tf__lead">{enquiryContent.fallbackPending}</p>
                {email ? <p className="tf__lead">Email us at <a href={`mailto:${email}`}>{email}</a>.</p> : null}
              </div>
            ) : (
              <TalkForm testMode={status.mode === "test"} fallbackEmail={email} />
            )}
          </section>
        </main>
      </div>
    </>
  );
}
