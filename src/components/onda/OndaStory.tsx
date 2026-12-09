import { homeContent as c } from "@/content/home";
import { faqItems } from "@/content/faq";
import { homeStock } from "@/content/media";
import { ArrowLink, Dot, Stock } from "./parts";

/** Photo collage that deals out from a pile, with what each discipline owns. */
export function OndaStudio() {
  const { studio } = c;
  // Order and shape are fixed by the collage CSS: wide, tall, tall, wide, wide.
  const shapes = [
    { cls: "shot shot--wide", w: 1400, h: 933 },
    { cls: "shot shot--tall", w: 900, h: 1200 },
    { cls: "shot shot--tall", w: 900, h: 1200 },
    { cls: "shot shot--wide", w: 1400, h: 933 },
    { cls: "shot shot--wide", w: 1400, h: 933 },
  ];
  return (
    <section id="studio" data-8b-section="studio" aria-labelledby="studio-title">
      <div className="studio__head">
        <h2 className="m-text-3" id="studio-title">{studio.title}<Dot /></h2>
        <p className="m-text-5 studio__lead" data-8b-motion="ink" data-8b-split="words">{studio.lead}</p>
      </div>
      <div className="studio__collage">
        {shapes.map((s, i) => (
          <figure className={s.cls} key={homeStock.studio[i].key}>
            <Stock item={homeStock.studio[i]} width={s.w} height={s.h} />
          </figure>
        ))}
        <div className="studio__roles">
          <h3 className="m-text-7" data-8b-motion="rise">{studio.rolesTitle}<Dot /></h3>
          <ul data-8b-items=":scope > li">
            {studio.roles.map((r) => (
              <li className="role" key={r.name}>
                <span className="m-text-7">{r.name}</span>
                <span className="m-text-6 role__place">{r.owns}</span>
              </li>
            ))}
          </ul>
          <ArrowLink href={studio.cta.href} label={studio.cta.label} />
        </div>
      </div>
    </section>
  );
}

/** Four stories beside a sticky photo frame. Here: how an engagement works. */
export function OndaEngagement() {
  const { engagement } = c;
  return (
    <section id="journal" data-8b-section="journal" aria-labelledby="journal-title">
      <div className="journal__head">
        <h2 className="m-text-3" id="journal-title" data-8b-motion="rise">{engagement.title}<Dot /></h2>
      </div>
      <div className="journal__body">
        <div className="journal__frame" data-8b-items=":scope > img" data-8b-fixed="4">
          {homeStock.journal.map((item) => (
            <Stock key={item.key} item={item} className="journal__shot" width={1000} height={1250} />
          ))}
        </div>
        <ol className="journal__list" data-8b-items=":scope > .story" data-8b-fixed="4">
          {engagement.stories.map((s) => (
            <li className="story" key={s.kind}>
              <p className="m-text-6 story__meta"><span>{s.kind}</span> · {s.note}</p>
              <h3 className="m-text-7">{s.title}</h3>
              <p className="m-text story__text">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Native <details> accordion, fed by the same items as /faq. */
export function OndaFaq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <h2 className="m-text-3 faq__title" id="faq-title" data-8b-motion="rise">{c.faq.title}<Dot /></h2>
      <div className="faq__list" data-8b-items=":scope > details">
        {faqItems.map((item) => (
          <details className="faq__item" key={item.id}>
            <summary className="m-text-7">{item.question}<span className="faq__mark" aria-hidden="true" /></summary>
            <p className="m-text faq__answer">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
