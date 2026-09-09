"use client";

import { useState } from "react";
import { site } from "@/data/site";

const filters = ["All", "E-Commerce", "Platform"] as const;

export function Portfolio() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [activeId, setActiveId] = useState<string | null>(site.projects[0]?.id ?? null);

  const projects =
    filter === "All"
      ? site.projects
      : site.projects.filter((p) => p.category === filter);

  const active = site.projects.find((p) => p.id === activeId) ?? projects[0];

  return (
    <section id="portfolio" className="border-t border-line py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          Portfolio
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Featured Projects
        </h2>
        <p className="mt-4 max-w-2xl text-muted">
          Selected web products built with React, Next.js, Node.js, TypeScript,
          GraphQL, and PostgreSQL — from WhatsApp commerce to rewards platforms.
        </p>

        <div
          className="mt-10 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Project filters"
        >
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={filter === item}
              onClick={() => {
                setFilter(item);
                const next =
                  item === "All"
                    ? site.projects[0]
                    : site.projects.find((p) => p.category === item);
                if (next) setActiveId(next.id);
              }}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition ${
                filter === item
                  ? "bg-accent text-[#041312]"
                  : "border border-line text-muted hover:text-foreground"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.id}
              className={`group cursor-pointer border p-6 transition sm:p-8 ${
                active?.id === project.id
                  ? "border-accent bg-accent-soft"
                  : "border-line bg-bg-elevated/40 hover:border-foreground/20"
              }`}
              onClick={() => setActiveId(project.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActiveId(project.id);
                }
              }}
              tabIndex={0}
              role="button"
              aria-pressed={active?.id === project.id}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                {project.category}
              </p>
              <h3 className="mt-3 font-display text-2xl font-semibold">
                {project.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {project.summary}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="border border-line px-2.5 py-1 text-[11px] uppercase tracking-wider text-muted"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {active && (
          <div className="mt-12 border border-line bg-bg-elevated/60 p-6 sm:p-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  Case study
                </p>
                <h3 className="mt-2 font-display text-3xl font-bold">
                  {active.title}
                </h3>
              </div>
            </div>
            <div className="mt-10 grid gap-10 md:grid-cols-3">
              {active.highlights.map((block) => (
                <div key={block.title}>
                  <h4 className="font-display text-lg font-semibold">
                    {block.title}
                  </h4>
                  <ul className="mt-4 space-y-3">
                    {block.points.map((point) => (
                      <li
                        key={point}
                        className="relative pl-4 text-sm leading-relaxed text-muted before:absolute before:left-0 before:top-2 before:h-1.5 before:w-1.5 before:bg-accent"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
