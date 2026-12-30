"use client";

import { useState } from "react";
import { ArrowUpRight, Github, ShieldCheck, Code2 } from "lucide-react";
import { profile, ProjectCategory } from "@/data/profile";

const CATEGORIES: ProjectCategory[] = [
  "All Works",
  "Cybersecurity & Recon",
  "Frontend & 3D",
];

export default function ProjectsSection() {
  const [selected, setSelected] = useState<ProjectCategory>("All Works");

  const filtered =
    selected === "All Works"
      ? profile.projects
      : profile.projects.filter((p) => p.category === selected);

  const featured = filtered.find((p) => p.featured);
  const gridItems = filtered.filter((p) => p.id !== featured?.id);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
            {"// WORK — Selected Works"}
          </p>
          <h2 className="mt-2 font-syne text-3xl font-bold text-slate-100 sm:text-4xl">
            Projects &amp; Security Research
          </h2>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = selected === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelected(cat)}
                className={`rounded-full px-4 py-1.5 font-mono text-xs transition ${
                  active
                    ? "bg-gradient-to-r from-emerald-500 to-cyan-500 font-semibold text-obsidian"
                    : "border border-slate-800 bg-surface text-slate-400 hover:border-emerald-500/40 hover:text-slate-100"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Featured Flagship Banner */}
      {featured && (
        <div className="glass-card mb-8 overflow-hidden rounded-2xl border border-emerald-500/30 p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-cyan-400">
                <Code2 className="h-3.5 w-3.5" />
                {featured.subtitle}
              </span>
              <h3 className="font-syne text-2xl font-bold text-slate-100 sm:text-3xl">
                {featured.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                {featured.description}
              </p>
              {featured.impact && (
                <p className="font-mono text-xs text-emerald-400">
                  ★ {featured.impact}
                </p>
              )}
              <div className="flex flex-wrap gap-2 pt-1">
                {featured.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-slate-700/80 bg-slate-900/70 px-2.5 py-1 font-mono text-xs text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap gap-3">
              {featured.githubUrl && (
                <a
                  href={featured.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-emerald-400/50 hover:text-emerald-300"
                >
                  <Github className="h-4 w-4" />
                  Source
                </a>
              )}
              {featured.liveUrl && (
                <a
                  href={featured.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-obsidian transition hover:brightness-110"
                >
                  Explore
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 3-Column Project Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {gridItems.map((project) => (
          <article
            key={project.id}
            className="glass-card flex flex-col justify-between rounded-2xl p-6 transition hover:-translate-y-1"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-cyan-400">
                  {project.subtitle}
                </span>
                {project.category === "Cybersecurity & Recon" ? (
                  <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" />
                ) : (
                  <Code2 className="h-4 w-4 shrink-0 text-cyan-400" />
                )}
              </div>
              <h3 className="mt-3 font-syne text-xl font-bold text-slate-100">
                {project.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                {project.description}
              </p>
            </div>

            <div className="mt-6 space-y-4">
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-slate-800 bg-slate-900/80 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-4 border-t border-slate-800/80 pt-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300 transition hover:text-emerald-400"
                  >
                    <Github className="h-3.5 w-3.5" />
                    Code / Writeup
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-cyan-400 transition hover:text-cyan-300"
                  >
                    Live
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
