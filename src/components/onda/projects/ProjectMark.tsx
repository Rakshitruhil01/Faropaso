import type { Project } from "@/content/projects";
import { vars } from "../parts";

/** Square brand tile until a real logo is supplied (see Project.mark). */
export function ProjectMark({ project, size = 40 }: { project: Project; size?: number }) {
  const { mark } = project;
  return (
    <span className="pj-mark" aria-hidden="true" style={vars({ "--mark-bg": mark.bg, "--mark-fg": mark.fg, "--mark-size": `${size}px` })}>
      {mark.letter}
    </span>
  );
}
