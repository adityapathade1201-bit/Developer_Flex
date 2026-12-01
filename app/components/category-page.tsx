"use client";

import { ArrowLeft, ArrowUpRight, Code2 } from "lucide-react";
import Link from "next/link";
import { useRef, type CSSProperties } from "react";
import type { ProjectRecord } from "../data/projects";
import { ProjectPreview } from "./project-preview";
import { ThemeToggle } from "./theme-provider";
import { useStackedCards } from "./use-stacked-cards";

type Door = { id: string; number: string; name: string; description: string };

export function CategoryPage({ door, categoryProjects }: { door: Door; categoryProjects: ProjectRecord[] }) {
  const pageRef = useRef<HTMLElement>(null);
  useStackedCards(pageRef, [door.id]);

  return (
    <main className="site-shell category-page" ref={pageRef}>
      <header className="category-nav">
        <Link className="back-to-doors" href={`/#${door.id}`}>
          <ArrowLeft size={17} aria-hidden="true" /> Back to the doors
        </Link>
        <ThemeToggle />
      </header>

      <section className="category-hero" aria-labelledby="category-title">
        <p className="eyebrow"><span /> Discipline {door.number} / 04</p>
        <h1 id="category-title">{door.name}</h1>
        <p>{door.description}</p>
      </section>

      <section className="project-showcase" aria-labelledby="showcase-title">
        <div className="section-label"><span>Selected work</span><span id="showcase-title">Project showcase</span></div>

        <div className="cert-stack-list project-stack-list">
          {categoryProjects.map((project, index) => {
            const numberLabel = String(index + 1).padStart(2, "0");
            const totalLabel = String(categoryProjects.length).padStart(2, "0");
            const isReversed = index % 2 === 1;
            const stackStyle = {
              "--stack-index": index,
              "--stack-top": `${24 + Math.min(index, 5) * 10}px`,
            } as CSSProperties;

            return (
              <article
                className={`cert-stack-card project-stack-card ${isReversed ? "is-reversed" : ""}`}
                key={`${project.title}-${index}`}
                style={stackStyle}
              >
                <span className="cert-stack-shade" aria-hidden="true" />

                <div className="cert-stack-info">
                  <div className="cert-stack-meta">
                    <span className="cert-stack-num">{numberLabel} / {totalLabel}</span>
                    <span className="cert-stack-cat">{door.name}</span>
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
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noreferrer">
                        <Code2 size={16} aria-hidden="true" /> GitHub
                      </a>
                    )}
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

      <section className="related-projects" aria-labelledby="related-title">
        <p className="eyebrow"><span /> More to come</p>
        <h2 id="related-title">Other related projects.</h2>
        <p>Additional work will appear here as project details become available.</p>
      </section>
    </main>
  );
}
