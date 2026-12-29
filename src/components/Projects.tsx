"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Code2, Star } from "lucide-react";
import {
  additionalProjects,
  featuredProjects,
  type ProjectCategory,
} from "@/data/portfolio";

type FilterOption = "All" | ProjectCategory;

const filters: FilterOption[] = [
  "All",
  "Full-Stack & Web",
  "Systems & Engineering",
  "Web3 & DeFi",
];

const languageColors: Record<string, string> = {
  Rust: "bg-orange-400",
  TypeScript: "bg-sky-400",
  "C#": "bg-violet-400",
  JavaScript: "bg-amber-400",
  Python: "bg-emerald-400",
  "Hardware / PV": "bg-teal-400",
};

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");

  const visibleProjects =
    activeFilter === "All"
      ? featuredProjects
      : featuredProjects.filter((p) => p.category === activeFilter);

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-t border-slate-800/60 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
              02 / Featured Work
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Featured Engineering &amp; Software Projects
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
              Full-stack web platforms, electrical &amp; IoT systems, and
              decentralized protocols built for reliability and real-world impact.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {filters.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-all ${
                    isActive
                      ? "border border-cyan-400/50 bg-cyan-500/15 text-cyan-200 shadow-sm shadow-cyan-500/10"
                      : "border border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <article
              key={project.name}
              className="glass-card group flex min-w-0 flex-col justify-between rounded-2xl p-5 transition-all duration-200 hover:-translate-y-1 sm:p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md border border-indigo-400/25 bg-indigo-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-indigo-300">
                    {project.category}
                  </span>
                  <div className="flex items-center gap-3 text-xs text-slate-400">
                    {project.stars ? (
                      <span className="inline-flex items-center gap-1 text-amber-300">
                        <Star className="h-3.5 w-3.5 fill-amber-300" />
                        {project.stars}
                      </span>
                    ) : null}
                    <span className="inline-flex items-center gap-1.5 font-mono">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          languageColors[project.language] ?? "bg-slate-400"
                        }`}
                      />
                      {project.language}
                    </span>
                  </div>
                </div>

                <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl font-bold text-white transition-colors group-hover:text-cyan-300">
                  {project.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-cyan-300/90">
                  {project.tagline}
                </p>

                {project.badge ? (
                  project.badge.href ? (
                    <a
                      href={project.badge.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-300 transition-colors hover:border-emerald-400/60 hover:text-emerald-200"
                    >
                      {project.badge.label}
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  ) : (
                    <span className="mt-2.5 inline-flex items-center rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-300">
                      {project.badge.label}
                    </span>
                  )
                ) : null}

                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {project.description}
                </p>

                <ul className="mt-4 space-y-1.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs text-slate-400"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400/80" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-slate-800/80 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-slate-800/80 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-4">
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 transition-colors hover:text-cyan-200"
                    >
                      {project.repoLabel ?? "View Repository"}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-1 text-xs font-semibold text-cyan-200 transition-colors hover:border-cyan-400/60 hover:bg-cyan-500/20"
                    >
                      Live Demo
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16">
          <div className="flex items-center gap-2">
            <Code2 className="h-4 w-4 text-cyan-400" />
            <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-white">
              More Original Builds
            </h3>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {additionalProjects.map((repo) => (
              <a
                key={repo.name}
                href={repo.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card group flex flex-col justify-between rounded-xl p-4 transition-all hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-sm font-semibold text-slate-100 group-hover:text-cyan-300">
                      {repo.name}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-500 transition-colors group-hover:text-cyan-300" />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {repo.description}
                  </p>
                </div>
                <div className="mt-3 flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      languageColors[repo.language] ?? "bg-slate-400"
                    }`}
                  />
                  {repo.language}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
