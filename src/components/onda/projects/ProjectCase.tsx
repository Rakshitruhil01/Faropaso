import { site } from "@/content/site";
import { homeStock } from "@/content/media";
import { getOtherProjects, projectApproach, projectServices, projects, projectsPage } from "@/content/projects";
import type { Project, ProjectPhase } from "@/content/projects";
import { Accordion } from "./Accordion";
import type { AccordionItem } from "./Accordion";
import { ProjectCard } from "./ProjectCard";
import { ProjectImage } from "./ProjectImage";
import { ProjectMark } from "./ProjectMark";
import { ProjectStrip } from "./ProjectStrip";
import { ProjectsShell } from "./ProjectsShell";
import { vars } from "../parts";

const pad = (n: number) => String(n).padStart(2, "0");

function Check() {
  return (
    <svg className="pj-check" viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="8" />
      <path d="m4.6 8.3 2.3 2.3 4.5-4.9" />
    </svg>
  );
}

/** Left-hand heading + right-hand copy: the two-column rhythm every text block on the case page follows. */
function Row({ title, id, children }: { title: string; id: string; children: React.ReactNode }) {
  return (
    <div className="pj-wrap pj-row">
      <h2 className="pj-h2" id={id} data-8b-motion="rise">{title}</h2>
      <div className="pj-row__body">{children}</div>
    </div>
  );
}

function Figure({ item, ratio, eager = false }: { item: Project["images"]["hero"]; ratio: string; eager?: boolean }) {
  return (
    <figure className="pj-fig" style={vars({ "--ratio": ratio })}>
      <ProjectImage item={item} className="pj-fig__img" eager={eager} />
    </figure>
  );
}

function stepItems(phaseIndex: number, phase: ProjectPhase): AccordionItem[] {
  return phase.steps.map((step, i) => ({
    id: `${phaseIndex}-${i}`,
    title: `${pad(i + 1)} · ${step.title}`,
    content: (
      <>
        <p className="pj-p">{step.text}</p>
        <div className="pj-deliv">
          <p className="pj-deliv__label m-text-6">What you get</p>
          <ul className="pj-deliv__list">
            {step.deliverables.map((d) => (
              <li className="pj-chip" key={d}><Check />{d}</li>
            ))}
          </ul>
        </div>
      </>
    ),
  }));
}

/** Colours and fonts of the project's brand. Shown under the Branding steps. */
function BrandKit({ brand }: { brand: Project["brand"] }) {
  return (
    <div className="pj-kit">
      <div>
        <p className="pj-kit__label m-text-6">Colours</p>
        <ul className="pj-swatches">
          {brand.colors.map((c) => (
            <li className="pj-swatch" key={c.hex}>
              <span className="pj-swatch__dot" style={{ background: c.hex }} aria-hidden="true" />
              <span className="pj-swatch__name">{c.name}</span>
              <span className="pj-swatch__hex">{c.hex}</span>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className="pj-kit__label m-text-6">Fonts</p>
        <ul className="pj-fonts">
          {brand.fonts.map((f) => (
            <li className="pj-fonts__item" key={f.role}>
              <span className="pj-fonts__aa" aria-hidden="true">Aa</span>
              <span className="pj-fonts__name">{f.name}</span>
              <span className="pj-fonts__role">{f.role}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Phase({ project, phase, index }: { project: Project; phase: ProjectPhase; index: number }) {
  const titleId = `${phase.id}-title`;
  return (
    <section className="pj-phase" id={phase.id} aria-labelledby={titleId}>
      <div className="pj-wrap pj-row pj-phase__grid">
        <div className="pj-phase__side">
          <p className="pj-phase__count m-text-6" aria-hidden="true">
            <span>{pad(index + 1)}</span> / {pad(project.phases.length)}
          </p>
          <h3 className="pj-phase__title" id={titleId} data-8b-motion="rise">{phase.title}</h3>
        </div>
        <div className="pj-row__body">
          <p className="pj-p pj-p--lead">{phase.intro}</p>
          <Accordion items={stepItems(index, phase)} label={`${phase.title}: steps`} />
          <p className="pj-p">{phase.outcome}</p>
          {phase.id === "branding" ? <BrandKit brand={project.brand} /> : null}
        </div>
      </div>
      <div className="pj-wrap pj-figs" data-count={phase.figures.length}>
        {phase.figures.map((item, i) => (
          <Figure item={item} ratio={phase.figures.length > 1 ? "1 / 1" : "16 / 9"} key={i} />
        ))}
      </div>
    </section>
  );
}

/** /projects/[slug]: the full case study. Left column carries titles, the right carries the content. */
export function ProjectCase({ project }: { project: Project }) {
  const [portrait, avatarTwo] = homeStock.people;
  const others = getOtherProjects(project.slug);

  return (
    <ProjectsShell className="pj pj-case">
      <section className="pj-hero" aria-labelledby="case-title">
        <div className="pj-wrap pj-hero__grid">
          <div className="pj-hero__main">
            <p className="pj-brand">
              <ProjectMark project={project} />
              <span>{project.name}</span>
            </p>
            <h1 className="pj-h1" id="case-title" data-8b-motion="rise">{project.title}</h1>
          </div>
          <p className="pj-hero__lead">{project.lead}</p>
        </div>
      </section>

      <div className="pj-bleed">
        <Figure item={project.images.hero} ratio="16 / 9" eager />
      </div>

      <section className="pj-about" aria-labelledby="about-title">
        <div className="pj-wrap pj-about__grid">
          <h2 className="pj-h2" id="about-title" data-8b-motion="rise">About the project</h2>
          <div className="pj-copy">
            {project.about.map((text) => (
              <p className="pj-p" key={text} data-8b-motion="ink" data-8b-split="words">{text}</p>
            ))}
          </div>
          <dl className="pj-meta">
            <div>
              <dt className="pj-meta__label m-text-6">Industry</dt>
              <dd><span className="pj-pill">{project.industry}</span></dd>
            </div>
            <div>
              <dt className="pj-meta__label m-text-6">What we did</dt>
              <dd className="pj-meta__list">
                {project.services.map((s) => <span className="pj-pill" key={s}>{s}</span>)}
              </dd>
            </div>
          </dl>
        </div>

        <div className="pj-wrap pj-numbers">
          <ul className="pj-stats">
            {project.stats.map((stat) => (
              <li className="pj-stat" key={stat.label}>
                <span className="pj-stat__value">{stat.value}</span>
                <span className="pj-stat__label">{stat.label}</span>
              </li>
            ))}
          </ul>
          <aside className="pj-cta" aria-label="Start a project">
            <span className="pj-cta__faces" aria-hidden="true">
              <ProjectImage item={portrait} className="pj-cta__face" />
              <ProjectImage item={avatarTwo} className="pj-cta__face" />
            </span>
            <p className="pj-cta__title">{projectsPage.caseCta.title}</p>
            <a className="m-btn" href={site.cta.href}>
              <span className="m-btn__label">{projectsPage.caseCta.button}</span>
            </a>
          </aside>
        </div>
      </section>

      <section className="pj-story" aria-label="Project story">
        <div className="pj-wrap pj-split">
          <Figure item={project.images.aboutTall} ratio="388 / 467" />
          <Figure item={project.images.aboutWide} ratio="879 / 580" />
        </div>

        <Row title="Challenge" id="challenge-title">
          <p className="pj-p">{project.challenge}</p>
        </Row>

        <div className="pj-wrap">
          <Figure item={project.images.process} ratio="16 / 9" />
        </div>

        <Row title="Our process" id="process-title">
          <p className="pj-p">{project.processIntro}</p>
          <ul className="pj-did">
            {projectServices.map((s) => (
              <li key={s.id}>
                <a className="pj-did__card" href={`#${s.id}`}>
                  <span className="pj-did__title">{s.title}</span>
                  <span className="pj-did__text">{s.text}</span>
                  {s.id === "branding" ? (
                    <span className="pj-did__dots" aria-hidden="true">
                      {project.brand.colors.map((c) => <i key={c.hex} style={{ background: c.hex }} />)}
                    </span>
                  ) : null}
                </a>
              </li>
            ))}
          </ul>
        </Row>

        {project.phases.map((phase, i) => (
          <Phase project={project} phase={phase} index={i} key={phase.id} />
        ))}

        <Row title="Results" id="results-title">
          <ul className="pj-results">
            {project.results.map((r) => (
              <li className="pj-results__item" key={r}><Check /><span>{r}</span></li>
            ))}
          </ul>
        </Row>

        <Row title="Our approach" id="approach-title">
          <p className="pj-p">{projectApproach}</p>
          <Accordion
            label="Team and tools"
            items={[
              {
                id: "team",
                title: "Team",
                content: (
                  <ul className="pj-deliv__list">
                    {project.team.map((t) => <li className="pj-chip" key={t}>{t}</li>)}
                  </ul>
                ),
              },
              {
                id: "tools",
                title: "Tools we used",
                content: (
                  <ul className="pj-deliv__list">
                    {project.tools.map((t) => <li className="pj-chip" key={t}>{t}</li>)}
                  </ul>
                ),
              },
            ]}
          />
        </Row>
      </section>

      <ProjectStrip project={project} />

      <section className="pj-others" aria-labelledby="others-title">
        <div className="pj-wrap">
          <h2 className="pj-others__title" id="others-title" data-8b-motion="rise">{projectsPage.otherCases}</h2>
          <ul className="pj-cards pj-cards--compact">
            {others.map((p) => <ProjectCard project={p} index={projects.indexOf(p)} compact key={p.slug} />)}
          </ul>
        </div>
      </section>
    </ProjectsShell>
  );
}
