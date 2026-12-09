import { homeContent as c } from "@/content/home";
import { homeStock } from "@/content/media";
import { ArrowLink, Dot, Stock, vars } from "./parts";
import { OndaHeroFx } from "./OndaHeroFx";

/** First screen: a one-word greeting whose full stop is a round photo that travels down the page. */
export function OndaHero() {
  const { hero } = c;
  return (
    <section id="hero" data-8b-section="hero" aria-labelledby="hero-title">
      <OndaHeroFx />
      <div className="hero__intro">
        <p className="m-text-5 hero__lead">{hero.lead}</p>
        <div className="hero__actions">
          <a className="m-btn hero__cta" href={c.navCta.href}>
            <span className="m-btn__label">{c.navCta.label}</span>
          </a>
          <ArrowLink className="m-link hero__link" href={hero.link.href} label={hero.link.label} />
        </div>
      </div>
      <h1 className="m-text-2 hero__title" id="hero-title" style={vars({ "--len": hero.word.length })}>
        <span className="hero__word">
          <span className="hero__mask">
            <span className="hero__glyphs">{hero.word}</span>
          </span>
        </span>
        <span className="hero__period" aria-hidden="true">
          <span className="hero__stage">
            <span className="hero__orbit"><span className="hero__moon" /></span>
            <span className="hero__aperture">
              <span className="hero__clip">
                <Stock item={homeStock.hero} className="hero__img" eager width={1200} height={1200} />
                <span className="hero__tint" />
              </span>
              <span className="hero__ping" />
            </span>
          </span>
        </span>
        <span className="sr-only">. {hero.seo}</span>
      </h1>
      <a className="hero__cue" href="#statement">
        <span>{hero.cue}</span>
        <span className="hero__cue-line" aria-hidden="true" />
      </a>
    </section>
  );
}

/** Two-line statement, a lead paragraph and an index of links into the page. */
export function OndaStatement() {
  const { statement: s } = c;
  return (
    <section id="statement" data-8b-section="statement" aria-labelledby="statement-title">
      <h2 className="m-text-3 statement__title" id="statement-title">
        <span className="statement__line">{s.lines[0]}</span>
        <span className="statement__line">
          {s.lines[1]}
          <Dot className="statement__dot" />
        </span>
      </h2>
      <div className="statement__body">
        <p className="m-text-5 statement__lead" data-8b-motion="ink" data-8b-split="words">{s.lead}</p>
        <nav className="statement__index" aria-label="On this page" data-8b-motion="arrive" data-8b-enter="85%">
          <ul data-8b-items=":scope > li">
            {s.index.map((l) => (
              <li key={l.label}><ArrowLink href={l.href} label={l.label} /></li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
