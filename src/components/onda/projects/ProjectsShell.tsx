import { OndaContact } from "../OndaContact";
import { SiteFooter } from "@/components/footer/SiteFooter";
import { OndaNav } from "../OndaNav";

/**
 * Frame shared by every projects page: the site navigation, the page, then the same closing "Let's talk"
 * section and footer as the home page. The navigation's in-page anchors are pointed back at the home page
 * (`offHome`). `className` lets the case page add its own scope (`pj pj-case`).
 */
export function ProjectsShell({ children, className = "pj" }: { children: React.ReactNode; className?: string }) {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <OndaNav offHome current="/projects" />
      <main id="main" className={className}>{children}</main>
      <OndaContact />
      <SiteFooter />
    </>
  );
}
