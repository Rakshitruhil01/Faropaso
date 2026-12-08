import { processPage } from "@/content/pages";
import { Process } from "@/components/process";
import { EstimatorSection } from "@/components/estimator";
import { PageHeader } from "../_components/PageHeader";
import { PageCta } from "../_components/PageCta";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/process", processPage.title, processPage.description);

export default function ProcessPage() {
  return (
    <>
      <PageHeader eyebrow="Process" title={processPage.title} lead={processPage.lead} />
      <Process />
      <EstimatorSection />
      <PageCta label="Plan your build" />
    </>
  );
}
