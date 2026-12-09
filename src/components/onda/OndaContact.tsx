import { site } from "@/content/site";
import { homeContent as c } from "@/content/home";
import { homeStock } from "@/content/media";
import { Stock, vars } from "./parts";

/**
 * One card on the arc. `a` is the angle on the ellipse in degrees (0 = right, 90 = top, 180 = left); the card is
 * tilted to follow the wheel. `frame` is the generic device it sits in, `tone` its colour, `s` its relative size.
 * Photos come from homeStock.closing in the same order.
 */
const CARDS = [
  { a: 225, frame: "browser", tone: "light", s: 1.05 },
  { a: 191, frame: "phone", tone: "dark", s: 1 },
  { a: 157, frame: "browser", tone: "dark", s: 1.1 },
  { a: 124, frame: "browser", tone: "tint", s: 0.86 },
  { a: 90, frame: "phone", tone: "light", s: 0.9 },
  { a: 56, frame: "browser", tone: "light", s: 0.88 },
  { a: 22, frame: "phone", tone: "dark", s: 1 },
  { a: -11, frame: "browser", tone: "dark", s: 1.08 },
  { a: -45, frame: "browser", tone: "light", s: 1 },
] as const;

/**
 * Closing "Let's talk" section. The brief itself lives on its own page (/talk), so this is the hand-off: a
 * headline, one clear button and a ring of tilted web and phone frames that slide behind the footer below.
 * The frames are decorative and carry no claims: they hold stand-in stock photos, not client work.
 */
export function OndaContact() {
  const email = site.contacts.emailApproved && site.contacts.email ? site.contacts.email : "";
  const closing = c.contact.closing;

  return (
    <section id="contact" className="cta" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="cta__wheel" aria-hidden="true">
        {CARDS.map((card, i) => (
          <div key={i} className={`cta__card cta__card--${card.frame} cta__card--${card.tone}`} style={vars({ "--a": `${card.a}deg`, "--s": card.s, "--i": i })}>
            <div className="cta__float">
              <div className="cta__ui">
                {card.frame === "browser" ? (
                  <div className="cta__bar"><i /><i /><i /><b /></div>
                ) : (
                  <div className="cta__notch" />
                )}
                <Stock item={homeStock.closing[i]} className="cta__shot" width={card.frame === "phone" ? 480 : 640} height={card.frame === "phone" ? 600 : 480} />
                <div className="cta__lines"><span /><span /><em /></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="cta__body">
        <h2 className="cta__title" id="contact-title">{closing.title}</h2>
        <p className="m-text-5 cta__text">{closing.text}</p>
        <a className="cta__btn" href={closing.button.href}>
          <span className="cta__btn-label">{closing.button.label}</span>
          <span className="cta__btn-go" aria-hidden="true">
            <svg viewBox="0 0 16 16"><path d="M2.5 8h10.5M8.5 3.5 13 8l-4.5 4.5" /></svg>
            <svg viewBox="0 0 16 16"><path d="M2.5 8h10.5M8.5 3.5 13 8l-4.5 4.5" /></svg>
          </span>
        </a>
        {email ? <a className="cta__mail" href={`mailto:${email}`}>{email}</a> : null}
      </div>
    </section>
  );
}
