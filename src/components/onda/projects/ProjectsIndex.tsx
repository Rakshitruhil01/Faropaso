import { projects, projectsPage } from "@/content/projects";
import { Dot } from "../parts";
import { ProjectCard } from "./ProjectCard";
import { ProjectsShell } from "./ProjectsShell";

/** /projects: a dark title block, then the five project cards on a staggered two-column grid. */
export function ProjectsIndex() {
  return (
    <ProjectsShell>
      <section className="pj-hero pj-hero--index" aria-labelledby="projects-title">
        <div className="pj-wrap pj-hero__grid">
          <div className="pj-hero__main">
            <p className="pj-eyebrow m-text-6">{String(projects.length).padStart(2, "0")} cases</p>
            <h1 className="pj-h1 pj-h1--xl" id="projects-title" data-8b-motion="rise">{projectsPage.title}<Dot /></h1>
          </div>
          <p className="pj-hero__lead">{projectsPage.lead}</p>
        </div>
      </section>

      <section className="pj-list" aria-label="All projects">
        <div className="pj-wrap">
          <ul className="pj-cards">
            {projects.map((project, i) => <ProjectCard project={project} index={i} eager={i < 2} key={project.slug} />)}
          </ul>
          <p className="pj-note m-text-6">{projectsPage.note}</p>
        </div>
      </section>
    </ProjectsShell>
  );
}
