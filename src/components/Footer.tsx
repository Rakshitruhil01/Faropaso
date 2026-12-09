import Link from "next/link";
import { site, getNavRoutes, navGroups } from "@/content";
import type { NavGroup } from "@/content";
import { hasVisibleWork } from "@/components/work";
import { BrandMark } from "@/components/brand";
import { ThemeToggle } from "./ThemeToggle";
import { CopyEmail } from "./CopyEmail";
import { FooterMail } from "./FooterMail";
import { HideOnInvitePages } from "./HideOnInvitePages";
import styles from "./Footer.module.css";

const sitemapOrder: NavGroup[] = ["explore", "services", "company"];

export function Footer() {
  const year = new Date().getFullYear();
  const hasWork = hasVisibleWork();
  // Only routes with `enabled: true` in src/content/nav.ts appear. Empty groups are skipped.
  const groups = sitemapOrder
    .map((g) => ({ id: g, label: navGroups[g], routes: getNavRoutes({ hasWork, group: g }) }))
    .filter((g) => g.routes.length > 0);
  const legal = getNavRoutes({ hasWork, group: "legal" });

  return (
    <footer className={styles.footer} data-tone="inverse">
      <HideOnInvitePages>
        <div className="container">
          <FooterMail />
        </div>
      </HideOnInvitePages>

      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <p className={styles.mark}>
            <BrandMark size={36} />
            <span>{site.brand.name}</span>
          </p>
          <p className={styles.note}>{site.footer.note}</p>
          <HideOnInvitePages>
            <Link className={styles.cta} href={site.cta.href}>{site.cta.label}</Link>
          </HideOnInvitePages>
          {site.contacts.emailApproved && site.contacts.email ? (
            <CopyEmail email={site.contacts.email} className={styles.email} toastClassName={styles.toast} />
          ) : null}
        </div>

        {groups.length > 0 ? (
          <nav aria-label="Footer" className={styles.sitemap}>
            {groups.map((g) => (
              <div key={g.id}>
                <h2 className={styles.groupTitle}>{g.label}</h2>
                <ul className={styles.links}>
                  {g.routes.map((r) => (
                    <li key={r.href}>
                      <Link href={r.href}>{r.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        ) : null}
      </div>

      <div className={`container ${styles.base}`}>
        <p className={styles.small}>© {year} {site.brand.name}</p>
        {legal.length > 0 ? (
          <nav aria-label="Legal">
            <ul className={styles.legal}>
              {legal.map((r) => (
                <li key={r.href}>
                  <Link href={r.href}>{r.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
        <ThemeToggle placement="up" />
        <a className={styles.top} href="#top">Back to top</a>
      </div>
    </footer>
  );
}
