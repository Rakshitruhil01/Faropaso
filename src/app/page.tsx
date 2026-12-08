import { JsonLd, organizationJsonLd } from "@/lib/seo";
import { Hero } from "@/components/hero";
import { Process } from "@/components/process";
import { Team } from "@/components/team";
import { Faq } from "@/components/faq";
import { TalkClose } from "@/components/enquiry";
import { faqItems } from "@/content/faq";

/** Page order: hero, process, team, FAQ, then a link to /talk. Work and services have their own routes. */
export default function Home() {
  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <Hero />
      <Process scene />
      <Team />
      <Faq items={faqItems.slice(0, 6)} moreHref="/faq" />
      <TalkClose />
    </>
  );
}
