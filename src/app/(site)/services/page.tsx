import { Services, servicesCopy } from "@/components/services";
import { Faq } from "@/components/faq";
import { faqItems } from "@/content/faq";
import { pageMetadata } from "@/lib/seo";
import { PageCta } from "../_components/PageCta";

export const metadata = pageMetadata("/services", "Services", servicesCopy.intro);

/** The two offers, the common questions, then one closing enquiry invitation. */
export default function ServicesPage() {
  return (
    <>
      <Services />
      <Faq items={faqItems.slice(0, 6)} moreHref="/faq" />
      <PageCta />
    </>
  );
}
