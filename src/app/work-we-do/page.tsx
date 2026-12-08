import { notFound } from "next/navigation";
import { SelectedWork, hasVisibleWork } from "@/components/work";
import { workCopy } from "@/content/work";
import { pageMetadata } from "@/lib/seo";
import { PageCta } from "../_components/PageCta";

export const metadata = pageMetadata(
  "/work-we-do",
  workCopy.eyebrow,
  "A selected Faropaso build: the task, our contribution, and the working example.",
);

/** Same rule as the nav: no visible case, no page. */
export default function WorkPage() {
  if (!hasVisibleWork()) notFound();
  return (
    <>
      <SelectedWork />
      <PageCta />
    </>
  );
}
