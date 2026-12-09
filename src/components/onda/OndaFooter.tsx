import { site } from "@/content/site";
import { homeContent as c } from "@/content/home";
import { homeStock } from "@/content/media";
import { ArrowLink, Dot, Stock, vars } from "./parts";

/** Closing "Bye" with the round photo full stop, link columns and the closing call to action. */
export function OndaFooter() {
  const { footer } = c;
  const bye = "Bye";
  return (
    <footer id="footer" data-8b-section="footer">
      <p className="m-text-2 footer__bye" style={vars({ "--len": bye.length })}>
        <span className="footer__word">{bye}</span>
        <span className="footer__period" aria-hidden="true">
          <span className="footer__aperture">
            <Stock item={homeStock.hero} className="footer__img" width={1200} height={1200} />
            <span className="footer__tint" />
          </span>
        </span>
      </p>
      <div className="footer__grid">
        <nav className="footer__col" aria-label="Footer">
          <p className="m-text-6 footer__label">Explore</p>
          {footer.explore.map((l) => <a className="m-link-2" href={l.href} key={l.label}>{l.label}</a>)}
        </nav>
        <nav className="footer__col" aria-label="Pages">
          <p className="m-text-6 footer__label">Pages</p>
          {footer.pages.map((l) => <a className="m-link-2" href={l.href} key={l.label}>{l.label}</a>)}
        </nav>
        <div className="footer__col">
          <p className="m-text-6 footer__label">Talk</p>
          <a className="m-link-2" href="#contact">Start your brief</a>
          {site.contacts.emailApproved && site.contacts.email ? (
            <a className="m-link-2" href={`mailto:${site.contacts.email}`}>{site.contacts.email}</a>
          ) : null}
        </div>
        <div className="footer__news">
          <p className="m-text-7">{footer.ctaTitle}<Dot /></p>
          <div className="footer__field">
            <ArrowLink href="#contact" label={site.cta.label} />
          </div>
          <p className="m-text-6 footer__note">{footer.ctaNote}</p>
        </div>
      </div>
      <div className="footer__legal m-text-6">
        <p>
          © 2026 {site.brand.name} · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit>8B</a>
        </p>
        <p>
          {footer.legal.map((l, i) => (
            <span key={l.label}>
              {i > 0 ? " · " : ""}
              <a href={l.href} style={{ color: "inherit" }}>{l.label}</a>
            </span>
          ))}
        </p>
      </div>
    </footer>
  );
}
