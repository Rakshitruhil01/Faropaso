import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";
import { ProjectCase } from "@/components/onda/projects/ProjectCase";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) return {};
  return pageMetadata(`/projects/${project.slug}`, `${project.name}: ${project.title}`, project.summary);
}

export default async function Page({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  return <ProjectCase project={project} />;
}
