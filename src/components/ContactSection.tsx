"use client";

import { useState, FormEvent } from "react";
import { Mail, Github, Linkedin, ShieldAlert, Send, CheckCircle2 } from "lucide-react";
import { profile } from "@/data/profile";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [inquiry, setInquiry] = useState("Frontend Development Project");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Portfolio] ${inquiry} from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nInquiry: ${inquiry}\n\n${message}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mb-10">
        <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
          {"// CONTACT — Let's build & secure something."}
        </p>
        <h2 className="mt-2 font-syne text-3xl font-bold text-slate-100 sm:text-4xl">
          Get in Touch
        </h2>
      </div>

      <div className="grid gap-8 lg:grid-cols-5">
        {/* Left Direct Contact Cards */}
        <div className="space-y-4 lg:col-span-2">
          <a
            href={`mailto:${profile.email}`}
            className="glass-card flex items-center gap-4 rounded-2xl p-5 transition hover:border-emerald-500/40"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <p className="font-mono text-xs text-slate-400">EMAIL</p>
              <p className="text-sm font-medium text-slate-100">{profile.email}</p>
            </div>
          </a>

          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="glass-card flex items-center gap-4 rounded-2xl p-5 transition hover:border-emerald-500/40"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-400">
              <Github className="h-5 w-5" />
            </div>
            <div>
              <p className="font-mono text-xs text-slate-400">GITHUB</p>
              <p className="text-sm font-medium text-slate-100">Code &amp; Security Tools</p>
            </div>
          </a>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="glass-card flex items-center gap-4 rounded-2xl p-5 transition hover:border-cyan-500/40"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-400">
              <Linkedin className="h-5 w-5" />
            </div>
            <div>
              <p className="font-mono text-xs text-slate-400">LINKEDIN</p>
              <p className="text-sm font-medium text-slate-100">Professional Profile</p>
            </div>
          </a>

          <a
            href={profile.hackerone}
            target="_blank"
            rel="noreferrer"
            className="glass-card flex items-center gap-4 rounded-2xl p-5 transition hover:border-emerald-500/40"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <div>
              <p className="font-mono text-xs text-slate-400">BUG BOUNTY / CTF</p>
              <p className="text-sm font-medium text-slate-100">HackerOne &amp; TryHackMe</p>
            </div>
          </a>
        </div>

        {/* Right Inquiry Form */}
        <form
          onSubmit={handleSubmit}
          className="glass-card space-y-5 rounded-2xl p-6 sm:p-8 lg:col-span-3"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block font-mono text-xs uppercase text-slate-400">
                Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-xl border border-slate-800 bg-[#070B10] px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-xs uppercase text-slate-400">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-slate-800 bg-[#070B10] px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block font-mono text-xs uppercase text-slate-400">
              Inquiry
            </label>
            <select
              value={inquiry}
              onChange={(e) => setInquiry(e.target.value)}
              className="w-full rounded-xl border border-slate-800 bg-[#070B10] px-4 py-2.5 text-sm text-slate-100 focus:border-emerald-500 focus:outline-none"
            >
              <option>Frontend Development Project</option>
              <option>Security Audit / Pentesting</option>
              <option>Bug Bounty / Collaboration</option>
              <option>Full-Time / Internship Role</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block font-mono text-xs uppercase text-slate-400">
              Message
            </label>
            <textarea
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about your project, security scope, or role..."
              className="w-full rounded-xl border border-slate-800 bg-[#070B10] px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-6 py-3 text-sm font-semibold text-obsidian transition hover:brightness-110"
            >
              <Send className="h-4 w-4" />
              Send Message
            </button>
            {sent && (
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-400">
                <CheckCircle2 className="h-4 w-4" />
                Email draft opened!
              </span>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
