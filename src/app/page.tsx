import { MapPin, ArrowRight, ShieldCheck, GraduationCap } from "lucide-react";
import Navbar from "@/components/Navbar";
import SecurityMeshCanvas from "@/components/SecurityMeshCanvas";
import InteractiveTerminal from "@/components/InteractiveTerminal";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";
import { profile } from "@/data/profile";

export default function HomePage() {
  return (
    <div className="cyber-grid min-h-screen">
      <Navbar />

      <main className="pt-20">
        {/* HERO SECTION */}
        <section
          id="hero"
          className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 lg:pt-16"
        >
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Intro */}
            <div className="space-y-6 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-400">
                  {"// "}
                  {profile.headline.toUpperCase()}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-400">
                  <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                  {profile.location}
                </span>
              </div>

              <h1 className="font-syne text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-100 sm:text-6xl">
                Building interfaces.{" "}
                <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                  Securing
                </span>{" "}
                the web.
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {profile.heroSummary}
              </p>

              {/* Tech & Security Quick Pills */}
              <div className="flex flex-wrap gap-2">
                {profile.heroPills.map((pill) => (
                  <span
                    key={pill}
                    className="rounded-lg border border-slate-800 bg-surface/90 px-3 py-1 font-mono text-xs text-slate-300"
                  >
                    {pill}
                  </span>
                ))}
              </div>

              {/* Dual CTAs */}
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-5 py-3 text-sm font-semibold text-obsidian transition hover:brightness-110"
                >
                  View Projects
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-surface px-5 py-3 text-sm font-medium text-slate-200 transition hover:border-emerald-500/50 hover:text-emerald-300"
                >
                  Get in Touch
                </a>
              </div>
            </div>

            {/* Right 3D Security Mesh + Interactive Terminal */}
            <div className="space-y-4 lg:col-span-5">
              <div className="glass-card relative overflow-hidden rounded-2xl border border-cyan-500/20">
                <div className="pointer-events-none absolute left-4 top-3 z-10 flex items-center gap-2 font-mono text-[11px] text-cyan-400">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                  CYBER_GLOBE :: TELEMETRY_ACTIVE
                </div>
                <SecurityMeshCanvas />
              </div>
              <InteractiveTerminal />
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="mb-10">
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              {"// STACK — Mastered Tech & Security Stack"}
            </p>
            <h2 className="mt-2 font-syne text-3xl font-bold text-slate-100 sm:text-4xl">
              Frontend &amp; Offensive Security
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {profile.skillGroups.map((group) => (
              <div
                key={group.label}
                className="glass-card rounded-2xl p-6 transition hover:-translate-y-1"
              >
                <div
                  className={`mb-4 h-1 w-12 rounded-full ${
                    group.accent === "emerald"
                      ? "bg-emerald-400"
                      : "bg-cyan-400"
                  }`}
                />
                <h3 className="font-syne text-lg font-bold text-slate-100">
                  {group.label}
                </h3>
                <ul className="mt-4 space-y-3">
                  {group.items.map((item) => (
                    <li key={item.name}>
                      <p className="text-sm font-medium text-slate-200">
                        {item.name}
                      </p>
                      {item.detail && (
                        <p className="font-mono text-[11px] text-slate-400">
                          {item.detail}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <ProjectsSection />

        {/* CAREER & ABOUT SECTION */}
        <section id="experience" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="mb-10">
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              {"// CAREER — Path & Security Focus"}
            </p>
            <h2 className="mt-2 font-syne text-3xl font-bold text-slate-100 sm:text-4xl">
              Experience &amp; Background
            </h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left Timeline */}
            <div className="space-y-6 lg:col-span-7">
              {profile.career.map((item) => (
                <div key={item.role} className="glass-card rounded-2xl p-6 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="font-syne text-xl font-bold text-slate-100">
                        {item.role}
                      </h3>
                      <p className="font-mono text-xs text-cyan-400">
                        {item.organization} · {item.location}
                      </p>
                    </div>
                    <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300">
                      {item.period}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {item.summary}
                  </p>

                  {item.highlights && (
                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      {item.highlights.map((hl) => (
                        <div
                          key={hl.title}
                          className="rounded-xl border border-slate-800/90 bg-[#070B10]/80 p-3.5"
                        >
                          <p className="font-syne text-sm font-semibold text-emerald-400">
                            {hl.title}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-slate-400">
                            {hl.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-slate-800 bg-slate-900/80 px-2.5 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Right About Card */}
            <div className="lg:col-span-5">
              <div className="glass-card sticky top-24 space-y-6 rounded-2xl p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 font-syne text-base font-extrabold text-obsidian">
                    {profile.initials}
                  </div>
                  <div>
                    <h3 className="font-syne text-xl font-bold text-slate-100">
                      About {profile.name}
                    </h3>
                    <p className="font-mono text-xs text-emerald-400">
                      {profile.subHeadline}
                    </p>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-slate-300">
                  {profile.about.bio}
                </p>

                <div className="rounded-xl border border-slate-800 bg-[#070B10]/70 p-4">
                  <div className="flex items-center gap-2 font-mono text-xs text-cyan-400">
                    <GraduationCap className="h-4 w-4" />
                    EDUCATION &amp; FOCUS
                  </div>
                  <p className="mt-1.5 text-sm text-slate-200">
                    {profile.about.education}
                  </p>
                </div>

                <div>
                  <p className="mb-3 font-mono text-xs uppercase text-slate-400">
                    Core Highlights
                  </p>
                  <div className="grid grid-cols-2 gap-2.5">
                    {profile.about.badges.map((badge) => (
                      <div
                        key={badge}
                        className="flex items-center gap-2 rounded-xl border border-slate-800 bg-[#070B10]/60 px-3 py-2 text-xs font-medium text-slate-200"
                      >
                        <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                        {badge}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <ContactSection />
      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-800/80 bg-[#05080C] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-emerald-400 to-cyan-500 font-syne text-xs font-extrabold text-obsidian">
              {profile.initials}
            </span>
            <span className="font-mono text-xs text-slate-400">
              Built by {profile.name} · 2026 · {profile.location}
            </span>
          </div>
          <div className="flex items-center gap-5 font-mono text-xs text-slate-400">
            <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-emerald-400">
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-cyan-400">
              LinkedIn
            </a>
            <a href={profile.tryhackme} target="_blank" rel="noreferrer" className="hover:text-emerald-400">
              TryHackMe
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
