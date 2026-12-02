"use client";

import { useState, type PointerEvent } from "react";
import { DOO_DEMOS, PROJECTS, type ProjectFilter } from "../data/portfolio";

const FILTERS: { id: ProjectFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "core", label: "Projects" },
  { id: "ai", label: "AI Demos" },
];

export function WorkShowcase() {
  const [filter, setFilter] = useState<ProjectFilter>("all");

  const showCore = filter === "all" || filter === "core";
  const showDoo = filter === "all" || filter === "ai";

  const handleCardMove = (e: PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${Math.round(e.clientX - rect.left)}px`);
    el.style.setProperty("--my", `${Math.round(e.clientY - rect.top)}px`);
  };

  return (
    <div className="showcase">
      <div className="section-head">
        <div>
          <p className="eyebrow">01 / Work</p>
          <h2>Selected work.</h2>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filter projects">
          {FILTERS.map((f) => {
            const active = f.id === filter;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={active ? "filter-btn is-active" : "filter-btn"}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {showCore && (
        <div className="project-grid">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="project-card"
              onPointerMove={handleCardMove}
            >
              <div className="card-meta">
                <span className="card-category">{project.categoryLabel}</span>
                <span className="card-number">№ {project.number}</span>
              </div>

              <h3>{project.title}</h3>
              <p className="card-summary">{project.summary}</p>

              <ul className="stack-list" aria-label={`${project.title} stack`}>
                {project.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>

              <div className="card-actions">
                <a
                  className="action-link"
                  href={project.primaryLink.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>{project.primaryLink.label}</span>
                  <span className="arrow" aria-hidden="true">↗</span>
                </a>
                {project.extraLinks && (
                  <div className="extra-links">
                    {project.extraLinks.map((extra) => (
                      <a
                        key={extra.href}
                        className="mini-link"
                        href={extra.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {extra.label} <span aria-hidden="true">↗</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {showDoo && (
        <div className={showCore ? "doo-block" : "doo-block doo-block-flush"}>
          <div className="subhead">
            <div>
              <p className="sub-eyebrow">AI demos · Built for DOO</p>
              <h3>Interactive prototypes.</h3>
            </div>
          </div>

          <div className="doo-grid">
            {DOO_DEMOS.map((demo) => (
              <a
                key={demo.name}
                href={demo.href}
                target="_blank"
                rel="noreferrer"
                className="doo-card"
                onPointerMove={handleCardMove}
              >
                <div className="doo-top">
                  <span className="doo-role">{demo.role}</span>
                  <span className="doo-arrow" aria-hidden="true">↗</span>
                </div>
                <h4>{demo.name}</h4>
                <p>{demo.summary}</p>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
