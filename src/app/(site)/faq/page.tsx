import { faqItems, faqJsonLd } from "@/content/faq";
import { faqPage } from "@/content/pages";
import { Faq } from "@/components/faq";
import { PageHeader } from "../_components/PageHeader";
import { PageCta } from "../_components/PageCta";
import { JsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/faq", "FAQ", faqPage.description);

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqItems)} />
      <PageHeader eyebrow="FAQ" title={faqPage.title} />
      <Faq items={faqItems} headingLevel={2} bare />
      <PageCta />
    </>
  );
}
