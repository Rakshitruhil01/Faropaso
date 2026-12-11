import { OndaNav } from "./OndaNav";
import { OndaHero, OndaStatement } from "./OndaIntro";
import { OndaBring, OndaMethod, OndaServices, OndaWork } from "./OndaScenes";
import { OndaEngagement, OndaFaq, OndaStudio } from "./OndaStory";
import { OndaTestimonials } from "./OndaTestimonials";
import { OndaStats } from "./OndaStats";
import { OndaContact } from "./OndaContact";
import { SiteFooter } from "@/components/footer/SiteFooter";

/** Home page body in the Onda design. Section ids, data-8b-* attributes and class names drive its CSS and motion script. */
export function OndaPage() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <OndaNav />
      <main id="main">
        <OndaHero />
        <OndaStatement />
        <OndaWork />
        <OndaBring />
        <OndaServices />
        <OndaMethod />
        <OndaStudio />
        <OndaEngagement />
        <OndaTestimonials />
        <OndaStats />
        <OndaFaq />
        <OndaContact />
      </main>
      <SiteFooter />
    </>
  );
}
