import { homeContent as c } from "@/content/home";
import { homeStock } from "@/content/media";
import { Dot, Stock, vars } from "./parts";

/**
 * The counts below are fixed by the Onda CSS: 5 work cards, 6 wheel cards, 5 service cards, 4 process steps
 * (data-8b-fixed). Keep the content arrays in step with them.
 */

export function OndaWork() {
  const { work } = c;
  return (
    <section id="work" data-8b-section="work" aria-labelledby="work-title">
      <div className="work__plate" aria-hidden="true" />
      <div className="work__stage">
        <div className="work__head">
          <h2 className="m-text-3" id="work-title">{work.title}<Dot /></h2>
          <p className="m-text-5 work__lead">{work.lead}</p>
        </div>
        <div className="work__window">
          <ul className="work__track" data-8b-items=":scope > .case" data-8b-fixed="5">
            {work.cards.map((card, i) => (
              <li className="case" key={card.name}>
                <div className="case__media">
                  <Stock item={homeStock.cases[i]} className="case__img" width={1600} height={1000} />
                </div>
                <span className="m-badge case__tag">{card.tag}</span>
                <div className="case__text">
                  <h3 className="m-text-4 case__name">{card.name}</h3>
                  <p className="m-text-5 case__line">{card.line}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Six cards on a wheel that turns with scroll. Here: what the client brings, and what they get. */
export function OndaBring() {
  const { bring } = c;
  return (
    <section id="again" data-8b-section="again" aria-labelledby="again-title">
      <div className="again__stage">
        <div className="again__head">
          <h2 className="m-text-3" id="again-title">{bring.title}<Dot /></h2>
          <p className="m-text-5 again__lead">{bring.lead}</p>
        </div>
        <div className="again__swing">
          <ul className="again__wheel" data-8b-items=":scope > .partner">
            {bring.items.map((item, i) => (
              <li className="partner" key={item.name}>
                <div className="partner__card">
                  <Stock item={homeStock.partners[i]} className="partner__img" width={900} height={1125} />
                  <div className="partner__text">
                    <span className="m-badge partner__year">{item.tag}</span>
                    <h3 className="m-text-4 partner__name">{item.name}</h3>
                    <p className="m-text partner__line">{item.line}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Five cards that stack as you scroll, each with badges and a photo. */
export function OndaServices() {
  const { services } = c;
  return (
    <section id="capabilities" data-8b-section="capabilities" aria-labelledby="capabilities-title">
      <div className="capabilities__head">
        <h2 className="m-text-3" id="capabilities-title" data-8b-motion="rise">{services.title}<Dot /></h2>
        <p className="m-text-5 capabilities__lead">{services.lead}</p>
      </div>
      <ol className="capabilities__deck" data-8b-items=":scope > .service" data-8b-fixed="5">
        {services.items.map((s, i) => (
          <li className="service m-surface" key={s.title}>
            <div className="service__text">
              <h3 className="m-text-4">{s.title}</h3>
              <p className="m-text-5 service__line">{s.line}</p>
              <ul className="service__tags" data-8b-items=":scope > li">
                {s.tags.map((t) => <li className="m-badge" key={t}>{t}</li>)}
              </ul>
            </div>
            <div className="service__media" data-8b-motion="iris" data-8b-enter="86%">
              <Stock item={homeStock.services[i]} width={1200} height={900} />
            </div>
            <span className="service__shade" aria-hidden="true" />
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Four steps beside a ring the scroll draws round. */
export function OndaMethod() {
  const { method } = c;
  return (
    <section id="method" data-8b-section="method" aria-labelledby="method-title">
      <div className="method__head">
        <h2 className="m-text-3" id="method-title" data-8b-motion="rise">{method.title}<Dot /></h2>
        <p className="m-text-5 method__lead" data-8b-motion="ink" data-8b-split="words">{method.lead}</p>
      </div>
      <div className="method__body">
        <div className="method__ring" aria-hidden="true" data-8b-items=":scope > .method__station" data-8b-fixed="4">
          <svg className="method__svg" viewBox="0 0 400 400">
            <circle className="method__track" cx="200" cy="200" r="170" />
            <circle className="method__glow" cx="200" cy="200" r="170" pathLength="1" strokeDasharray="1 1" strokeDashoffset="0" />
            <circle className="method__arc" cx="200" cy="200" r="170" pathLength="1" strokeDasharray="1 1" strokeDashoffset="0" />
          </svg>
          <span className="method__station" style={vars({ "--x": 0, "--y": -1 })} />
          <span className="method__station" style={vars({ "--x": 1, "--y": 0 })} />
          <span className="method__station" style={vars({ "--x": 0, "--y": 1 })} />
          <span className="method__station" style={vars({ "--x": -1, "--y": 0 })} />
          <span className="method__arm"><span className="method__runner" /></span>
          <div className="method__core" data-8b-items=":scope > .method__count" data-8b-fixed="4">
            {method.steps.map((s, i) => (
              <span className="method__count" key={s.title}>
                <b>{String(i + 1).padStart(2, "0")}</b>
                <i>{s.title}</i>
              </span>
            ))}
          </div>
        </div>
        <ol className="method__steps" data-8b-items=":scope > .step" data-8b-fixed="4">
          {method.steps.map((s) => (
            <li className="step" key={s.title}>
              <h3 className="m-text-4">{s.title}</h3>
              <p className="m-text-5 step__text">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
