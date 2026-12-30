"use client";

import { useState, FormEvent } from "react";
import { Terminal } from "lucide-react";
import { profile } from "@/data/profile";

interface HistoryEntry {
  cmd: string;
  output: string[];
}

const COMMANDS: Record<string, () => string[]> = {
  help: () => [
    "Available commands: whoami, skills, bounties, projects, contact, clear",
  ],
  whoami: () => [
    `${profile.name} — ${profile.headline}`,
    `Location: ${profile.location} | Status: ${profile.availability}`,
    `Focus: Frontend Engineering (React/Next.js) + Ethical Hacking & Bug Bounty`,
  ],
  skills: () => [
    "[Frontend] React, Next.js, TypeScript, JavaScript, Tailwind CSS, Three.js",
    "[Security] OWASP Top 10, Burp Suite, Nmap, Wireshark, Web/API Pentesting",
    "[Labs]     TryHackMe, Hack The Box, Recon Automation",
  ],
  bounties: () => [
    "Bug Bounty & Pentest Focus:",
    "• Web & API vulnerabilities: IDOR, XSS, SSRF, Broken Auth, CSRF",
    "• Network & Traffic: Nmap enumeration, Wireshark PCAP inspection",
    "• Practice: Active CTF & offensive security labs (TryHackMe / HTB)",
  ],
  projects: () =>
    profile.projects.map(
      (p, i) => `0${i + 1}. ${p.title} [${p.category}]`
    ),
  contact: () => [
    `Email:  ${profile.email}`,
    `GitHub: ${profile.github}`,
    `Web:    ${profile.siteUrl}`,
  ],
};

const QUICK_CMDS = ["whoami", "skills", "bounties", "projects", "help"] as const;

export default function InteractiveTerminal() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<HistoryEntry[]>([
    {
      cmd: "whoami",
      output: COMMANDS.whoami(),
    },
  ]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "clear") {
      setHistory([]);
      return;
    }
    const handler = COMMANDS[cmd];
    const output = handler
      ? handler()
      : [`Command not found: "${cmd}". Type "help" for available commands.`];

    setHistory((prev) => [...prev.slice(-3), { cmd, output }]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput("");
  };

  return (
    <div className="glass-card overflow-hidden rounded-xl border border-emerald-500/25 shadow-2xl shadow-emerald-950/30">
      {/* Terminal Window Chrome */}
      <div className="flex items-center justify-between border-b border-slate-800/80 bg-[#0B111A] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          <span className="ml-2 flex items-center gap-1.5 font-mono text-xs text-slate-400">
            <Terminal className="h-3.5 w-3.5 text-emerald-400" />
            bhavana@sec-lab:~
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {QUICK_CMDS.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => runCommand(q)}
              className="rounded border border-slate-700/80 bg-slate-900/80 px-2 py-0.5 font-mono text-[11px] text-slate-300 transition hover:border-emerald-400/60 hover:text-emerald-300"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Terminal Output */}
      <div className="max-h-56 space-y-2.5 overflow-y-auto p-4 font-mono text-xs leading-relaxed">
        {history.map((entry, idx) => (
          <div key={idx} className="space-y-1">
            <div className="flex items-center gap-2 text-emerald-400">
              <span>$</span>
              <span className="text-slate-100">{entry.cmd}</span>
            </div>
            <div className="space-y-0.5 pl-4 text-slate-300">
              {entry.output.map((line, lIdx) => (
                <p key={lIdx}>{line}</p>
              ))}
            </div>
          </div>
        ))}

        {/* Input Prompt */}
        <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-1">
          <span className="text-emerald-400">$</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="type a command (e.g. skills, bounties, clear)..."
            aria-label="Interactive portfolio terminal"
            className="w-full bg-transparent text-slate-100 placeholder-slate-500 focus:outline-none"
          />
        </form>
      </div>
    </div>
  );
}
