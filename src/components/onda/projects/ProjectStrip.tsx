import { getProjectStrip, projectsPage } from "@/content/projects";
import type { Project } from "@/content/projects";
import { ProjectImage } from "./ProjectImage";

/**
 * A strip of the project's photos that drifts from right to left. Every tile has the same size and the same gap
 * (set in page-projects.css). The list is rendered twice and the track slides by exactly one list, so the loop
 * has no jump. The photos are decorative; the copy is hidden from assistive technology.
 */
export function ProjectStrip({ project }: { project: Project }) {
  const photos = getProjectStrip(project);
  return (
    <section className="pj-strip" aria-label={projectsPage.stripLabel}>
      <div className="pj-strip__track">
        {[0, 1].map((copy) => (
          <ul className="pj-strip__list" key={copy} aria-hidden={copy === 1 ? true : undefined}>
            {photos.map((item, i) => (
              <li className="pj-strip__tile" key={`${copy}-${i}`}>
                <ProjectImage item={item} className="pj-strip__img" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
