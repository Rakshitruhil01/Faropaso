import { JsonLd, organizationJsonLd } from "@/lib/seo";
import { Hero } from "@/components/hero";
import { SelectedWork } from "@/components/work";
import { Services } from "@/components/services";
import { Process } from "@/components/process";
import { Team } from "@/components/team";
import { Faq } from "@/components/faq";
import { EnquirySection } from "@/components/enquiry";
import { faqItems } from "@/content/faq";

/** Page order: hero and standards, work, services, process, team, FAQ, brief. The scope estimator lives on /process. */
export default function Home() {
  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <Hero />
      <SelectedWork />
      <Services />
      <Process />
      <Team />
      <Faq items={faqItems.slice(0, 6)} moreHref="/faq" />
      <EnquirySection />
    </>
  );
}
