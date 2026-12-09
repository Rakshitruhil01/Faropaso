import { site } from "@/content/site";
import { homeContent as c } from "@/content/home";
import { Dot } from "./parts";
import { OndaNavFx } from "./OndaNavFx";
import { LogoMark } from "./LogoMark";

/** Fixed top bar and phone menu overlay. Behaviour (open, close, focus trap) lives in public/onda/onda.js. */
export function OndaNav() {
  return (
    <header id="navigation" className="nav" data-8b-section="navigation">
      <OndaNavFx />
      <a className="nav__brand" href="#hero" aria-label={`${site.brand.name}, back to the top`}>
        <LogoMark size={30} />
        <span className="nav__word">{site.brand.name}<Dot /></span>
      </a>
      <nav className="nav__links" aria-label="Main">
        <ul data-8b-items=":scope > li">
          {c.nav.map((l) => (
            <li key={l.href}>
              <a className="m-link-2" href={l.href}>{l.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <a className="m-btn nav__cta" href={c.navCta.href}>
        <span className="m-btn__label">{c.navCta.label}</span>
      </a>
      <button className="m-btn-2 nav__menu" type="button" aria-expanded="false" aria-controls="menu">
        <span className="m-btn__label">Menu</span>
      </button>
      <div className="menu" id="menu" role="dialog" aria-modal="true" aria-label="Menu" hidden>
        <div className="menu__top">
          <button className="m-icon menu__close" type="button" aria-label="Close the menu">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3 3 13" /></svg>
          </button>
        </div>
        <ul className="menu__list" data-8b-items=":scope > li">
          {[...c.nav, c.navCta].map((l) => (
            <li key={l.href + l.label}>
              <a href={l.href}>{l.label}<Dot /></a>
            </li>
          ))}
        </ul>
        <p className="m-text menu__foot">{c.menuFoot}</p>
      </div>
    </header>
  );
}
