import { site } from "@/content/site";
import { footerColumns, footerLegal } from "@/content/footer";
import { contactConfig } from "@/content/contact";
import { LogoMark } from "@/components/onda/LogoMark";

/**
 * The one footer for every page: a large "Let's talk" heading with the contact details, link columns and a
 * small legal bar. Behind it a soft violet glow drifts slowly and fades out upward into the section above
 * (see styles/onda-local/section-footer.css). Plain anchors, so it works in every root layout.
 */
export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="ft" id="footer" data-8b-section="footer">
      <div className="ft__aurora" aria-hidden="true">
        <i /><i /><i />
      </div>

      <div className="ft__inner">
        <div className="ft__top">
          <div className="ft__lead">
            <h2 className="ft__title"><a href={site.cta.href}>Let’s talk</a></h2>
            <ul className="ft__contact">
              <li><a href={`mailto:${contactConfig.email}`}>{contactConfig.email}</a></li>
              {contactConfig.phone ? <li><a href={contactConfig.phone.href}>{contactConfig.phone.label}</a></li> : null}
              {contactConfig.whatsapp ? <li><a href={contactConfig.whatsapp}>WhatsApp</a></li> : null}
              {contactConfig.address ? (
                <li>
                  <address className="ft__address">
                    {contactConfig.address.map((line) => <span key={line}>{line}</span>)}
                  </address>
                </li>
              ) : null}
            </ul>
          </div>

          <nav className="ft__cols" aria-label="Footer">
            {footerColumns.map((col) => (
              <div className="ft__col" key={col.title}>
                <h3 className="ft__label">{col.title}</h3>
                <ul>
                  {col.links.map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="ft__legal">
          <p className="ft__copy">
            <LogoMark size={22} />
            <span>© {year} {site.brand.name}</span>
          </p>
          <ul className="ft__small">
            {footerLegal.map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}
            <li>Design: <a href="https://8b.com/" data-8b-credit>8B</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
