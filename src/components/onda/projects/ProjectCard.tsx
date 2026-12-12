import type { Project } from "@/content/projects";
import { ProjectImage } from "./ProjectImage";
import { ProjectMark } from "./ProjectMark";

const ARROW = "M2.5 8h10.5M8.5 3.5 13 8l-4.5 4.5";

/**
 * One project card: photo, the brand line, the headline and the services. The whole card is one link.
 * `compact` is the "Other projects" row on a case page: just the photo, brand line and headline, with nothing
 * laid over the photo. The full card adds a number, a Concept Project label and an arrow on the photo.
 */
export function ProjectCard({ project, index, compact = false, eager = false }: { project: Project; index: number; compact?: boolean; eager?: boolean }) {
  return (
    <li className="pj-card" data-compact={compact ? "" : undefined}>
      <a className="pj-card__link" href={`/projects/${project.slug}`}>
        <span className="pj-card__media">
          <ProjectImage item={project.images.hero} className="pj-card__img" eager={eager} />
          {compact ? null : (
            <>
              <span className="pj-card__index m-text-6" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              {project.sample ? <span className="m-badge pj-card__badge">Concept Project</span> : null}
              <span className="pj-card__go" aria-hidden="true">
                <svg viewBox="0 0 16 16"><path d={ARROW} /></svg>
                <svg viewBox="0 0 16 16"><path d={ARROW} /></svg>
              </span>
            </>
          )}
        </span>
        <span className="pj-card__body">
          <span className="pj-card__meta m-text-6">
            <ProjectMark project={project} size={26} />
            <span>{project.name}</span>
            <span className="pj-card__sep" aria-hidden="true" />
            <span>{project.industry}</span>
          </span>
          <h3 className="pj-card__title">{project.title}</h3>
          {compact ? null : (
            <span className="pj-card__tags">
              {project.services.map((s) => <span className="pj-tag" key={s}>{s}</span>)}
            </span>
          )}
        </span>
      </a>
    </li>
  );
}
