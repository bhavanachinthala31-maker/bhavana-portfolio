"use client";

import { useEffect, useState } from "react";
import { Github, Linkedin, Shield } from "lucide-react";
import { profile } from "@/data/profile";

const NAV_ITEMS = [
  { id: "hero", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Career" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-slate-800/70 bg-[#070B10]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a href="#hero" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-400 to-cyan-500 font-syne text-sm font-extrabold text-obsidian shadow-md shadow-emerald-500/20">
            {profile.initials}
          </span>
          <span className="font-syne text-base font-bold tracking-tight text-slate-100">
            {profile.name}
          </span>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative flex items-center gap-1.5 text-sm font-medium transition ${
                  isActive
                    ? "text-emerald-400"
                    : "text-slate-400 hover:text-slate-100"
                }`}
              >
                {isActive && (
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="rounded-lg border border-slate-800 p-2 text-slate-400 transition hover:border-emerald-500/40 hover:text-emerald-400"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="rounded-lg border border-slate-800 p-2 text-slate-400 transition hover:border-cyan-500/40 hover:text-cyan-400"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 px-3.5 py-2 text-xs font-semibold text-obsidian transition hover:brightness-110 sm:text-sm"
          >
            <Shield className="h-3.5 w-3.5" />
            Hire me
          </a>
        </div>
      </div>
    </header>
  );
}
