import { homeContent as c } from "@/content/home";
import { homeStock } from "@/content/media";
import { ArrowLink, Dot, GhostCta, PrimaryCta, Stock } from "./parts";
import { OndaHeroFx } from "./OndaHeroFx";

/**
 * First screen: who we are, what we do and how to start, with the violet lens artwork beside it. The greeting is
 * the eyebrow; the one h1 carries the proposition. The artwork's photo is the sphere that travels down the page
 * and becomes the full stop of "convert." in the next section (see scene-hero.css and the hero scene in onda.js).
 */
export function OndaHero() {
  const { hero } = c;
  return (
    <section id="hero" data-8b-section="hero" aria-labelledby="hero-title">
      <OndaHeroFx />
      <div className="hero__intro">
        <p className="hero__eyebrow"><span className="hero__eyebrow-dot" aria-hidden="true" />{hero.eyebrow}</p>
        <h1 className="hero__title" id="hero-title">
          <span className="hero__line">{hero.lines[0]}</span>
          <span className="hero__line">{hero.lines[1]}<Dot /></span>
        </h1>
        <p className="hero__lead">{hero.lead}</p>
        <div className="hero__actions">
          <PrimaryCta className="hero__cta" href={c.navCta.href} label={c.navCta.label} />
          <GhostCta className="hero__link" href={hero.link.href} label={hero.link.label} />
        </div>
      </div>
      <div className="hero__art" role="img" aria-label={hero.artLabel}>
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
      </div>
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
