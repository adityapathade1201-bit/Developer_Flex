"use client";

import { ArrowUpRight, Code2 } from "lucide-react";
import { useMemo, useRef, useState, type CSSProperties } from "react";
import { projects } from "../data/projects";
import { ProjectPreview } from "./project-preview";
import { SubpageHeader } from "./subpage-header";
import { useStackedCards } from "./use-stacked-cards";

const filters = [
  { label: "All", value: "all" },
  { label: "AI & ML", value: "ai-machine-learning" },
  { label: "Data Analytics", value: "data-analytics" },
  { label: "Web Development", value: "web-development" },
  { label: "Research & Innovation", value: "research-innovation" },
] as const;

export function WorkPage() {
  const pageRef = useRef<HTMLElement>(null);
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]["value"]>("all");
  const visibleProjects = useMemo(
    () => (activeFilter === "all" ? projects : projects.filter((project) => project.categories.includes(activeFilter))),
    [activeFilter],
  );

  useStackedCards(pageRef, [activeFilter]);

  return (
    <main className="site-shell collection-page" ref={pageRef}>
      <SubpageHeader />
      <section className="collection-hero" aria-labelledby="work-title">
        <p className="eyebrow"><span /> A single collection · {projects.length} projects</p>
        <h1 id="work-title">Selected <em>work.</em></h1>
        <p>Every documented project in one place, organized by the disciplines it explores.</p>
      </section>
      <section className="collection-body" aria-label="Project collection">
        <div className="collection-filters" role="tablist" aria-label="Filter projects">
          {filters.map((filter) => (
            <button
              key={filter.value}
              type="button"
              role="tab"
              aria-selected={activeFilter === filter.value}
              className={activeFilter === filter.value ? "is-active" : ""}
              onClick={() => setActiveFilter(filter.value)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="cert-stack-list project-stack-list">
          {visibleProjects.map((project, index) => {
            const numberLabel = String(index + 1).padStart(2, "0");
            const totalLabel = String(visibleProjects.length).padStart(2, "0");
            const isReversed = index % 2 === 1;
            const stackStyle = {
              "--stack-index": index,
              "--stack-top": `${24 + Math.min(index, 5) * 10}px`,
            } as CSSProperties;

            return (
              <article
                className={`cert-stack-card project-stack-card ${isReversed ? "is-reversed" : ""}`}
                key={project.title}
                style={stackStyle}
              >
                <span className="cert-stack-shade" aria-hidden="true" />

                <div className="cert-stack-info">
                  <div className="cert-stack-meta">
                    <span className="cert-stack-num">{numberLabel} / {totalLabel}</span>
                    <span className="cert-stack-cat">Project</span>
                  </div>

                  <h2>{project.title}</h2>
                  <p className="project-status">{project.status}</p>
                  <p className="cert-stack-desc">{project.description}</p>

                  <div className="tech-badges" aria-label="Technologies">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>

                  <div className="project-links">
                    <a href={project.github} target="_blank" rel="noreferrer">
                      <Code2 size={16} aria-hidden="true" /> GitHub
                    </a>
                    {project.liveDemo ? (
                      <a href={project.liveDemo} target="_blank" rel="noreferrer">
                        Live demo <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="demo-unavailable">Demo not deployed</span>
                    )}
                    {project.relatedRepositories?.map((repository) => (
                      <a href={repository.url} key={repository.url} target="_blank" rel="noreferrer">
                        <Code2 size={16} aria-hidden="true" /> {repository.label}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="cert-stack-media">
                  <div className="work-preview work-stack-preview">
                    <ProjectPreview project={project} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
