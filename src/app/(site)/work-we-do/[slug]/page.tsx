import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseTemplate, getVisibleWork } from "@/components/work";
import { JsonLd, breadcrumbJsonLd, creativeWorkJsonLd, pageMetadata } from "@/lib/seo";

/** Only visible work is routed; production excludes unpublished and unapproved cases (404). */
export const dynamicParams = false;

export function generateStaticParams() {
  return getVisibleWork().map((c) => ({ slug: c.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = getVisibleWork().find((w) => w.slug === slug);
  if (!c) return { title: "Work not found", robots: { index: false, follow: false } };
  return pageMetadata(`/work-we-do/${c.slug}`, c.title, c.summary, {
    noindex: c.status !== "published" || !c.publicationApproved,
  });
}

export default async function WorkCasePage({ params }: Props) {
  const { slug } = await params;
  const c = getVisibleWork().find((w) => w.slug === slug);
  if (!c) notFound();
  const path = `/work-we-do/${c.slug}`;
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work-we-do" },
          { name: c.title, path },
        ])}
      />
      <JsonLd data={creativeWorkJsonLd(c, path)} />
      <CaseTemplate c={c} />
    </>
  );
}
