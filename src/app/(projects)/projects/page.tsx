import { pageMetadata } from "@/lib/seo";
import { projectsPage } from "@/content/projects";
import { ProjectsIndex } from "@/components/onda/projects/ProjectsIndex";

export const metadata = pageMetadata("/projects", projectsPage.title, projectsPage.lead);

export default function Page() {
  return <ProjectsIndex />;
}
