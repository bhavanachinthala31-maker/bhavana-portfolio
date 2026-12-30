export type ProjectCategory = "All Works" | "Cybersecurity & Recon" | "Frontend & 3D";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All Works">;
  description: string;
  impact?: string;
  tags: string[];
  featured?: boolean;
  githubUrl?: string;
  liveUrl?: string;
}

export interface SkillGroup {
  label: string;
  accent: "emerald" | "cyan";
  items: { name: string; detail?: string }[];
}

export interface CareerItem {
  role: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
  highlights?: { title: string; detail: string }[];
  tags: string[];
}

export const profile = {
  // 1. Identity & Google Search SEO
  name: "Bhavana ch",
  initials: "BC",
  siteName: "bhavana.in",
  siteUrl: "https://www.bhavana.in",
  headline: "Frontend Developer & Ethical Hacker",
  subHeadline: "Bug Bounty Hunter · Web & API Security",
  seoTitle: "Bhavana ch — Frontend Developer & Ethical Hacker",
  seoDescription:
    "Portfolio of Bhavana ch, Frontend Developer, Ethical Hacker & Bug Bounty Hunter specializing in React, Next.js, Web & API Pentesting, OWASP Top 10, and Network Security.",
  location: "Chennai, India",
  availability: "Open to Frontend & Security Roles",
  heroTagline: "Crafting resilient interfaces. Breaking insecure systems.",
  heroSummary:
    "I build fast, accessible web applications with React, Next.js, and TypeScript—and audit them with an attacker's mindset across OWASP Top 10, API pentesting, and network security.",

  // 2. Contact & Social Links (edit these with your real URLs)
  email: "contact@bhavana.in",
  github: "https://github.com/bhavanachinthala31-maker",
  linkedin: "https://linkedin.com/in/your-username",
  tryhackme: "https://tryhackme.com/p/your-username",
  hackerone: "https://hackerone.com/your-username",
  resumeUrl: "#contact", // Replace with "/resume.pdf" once you add public/resume.pdf

  // 3. Hero Quick-Pills
  heroPills: [
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "OWASP Top 10",
    "Burp Suite",
    "Nmap",
    "Wireshark",
  ],

  // 4. Skill Categories
  skillGroups: [
    {
      label: "Frontend Engineering",
      accent: "emerald",
      items: [
        { name: "React & Next.js", detail: "SSR, App Router, SPA" },
        { name: "TypeScript & JavaScript", detail: "ES2024+, Strict Types" },
        { name: "Tailwind CSS & HTML5", detail: "Responsive UI Systems" },
        { name: "Three.js & WebGL", detail: "Interactive 3D Canvas" },
      ],
    },
    {
      label: "Web & API Pentesting",
      accent: "cyan",
      items: [
        { name: "OWASP Top 10", detail: "XSS, SQLi, IDOR, SSRF, CSRF" },
        { name: "Burp Suite", detail: "Proxy, Repeater, Intruder" },
        { name: "Bug Bounty Methodology", detail: "Recon, Triage & PoC Reports" },
        { name: "Auth & Session Audits", detail: "JWT, OAuth, Access Control" },
      ],
    },
    {
      label: "Network & Cloud Security",
      accent: "emerald",
      items: [
        { name: "Nmap & Enumeration", detail: "Port, Service & OS Discovery" },
        { name: "Wireshark", detail: "Packet & Traffic Inspection" },
        { name: "Linux & Bash", detail: "Hardening & Scripting" },
        { name: "Docker & Cloud Basics", detail: "Container & Env Hygiene" },
      ],
    },
    {
      label: "CTF Labs & Tooling",
      accent: "cyan",
      items: [
        { name: "TryHackMe & HTB", detail: "Offensive & Defensive Rooms" },
        { name: "Git & GitHub", detail: "CI/CD & Secure Workflows" },
        { name: "Python Automation", detail: "Recon & Parsing Scripts" },
        { name: "Security Reporting", detail: "CVSS Scoring & Remediation" },
      ],
    },
  ] as SkillGroup[],

  // 5. Projects
  projects: [
    {
      id: "enterprise-crm-ui",
      title: "Enterprise CRM Platform — Full UI",
      subtitle: "FLAGSHIP FRONTEND · END-TO-END UI",
      category: "Frontend & 3D",
      featured: true,
      description:
        "Designed and built the complete frontend UI for a Customer Relationship Management platform—featuring lead pipelines, customer lifecycle views, interactive data tables, filtering, and responsive workflow dashboards.",
      impact: "100% end-to-end UI architecture & component system built from scratch",
      tags: ["React", "Next.js", "TypeScript", "Tailwind CSS", "UI/UX"],
      githubUrl: "https://github.com/bhavanachinthala31-maker",
    },
    {
      id: "qa-audit-ui",
      title: "QA Audit Management System — Full UI",
      subtitle: "FRONTEND ENGINEERING · FULL UI",
      category: "Frontend & 3D",
      description:
        "Built the complete frontend interface for a QA Audit platform, enabling teams to run structured quality checklists, track defects, manage audit status flows, and review compliance reports cleanly.",
      tags: ["React", "TypeScript", "Tailwind CSS", "Dashboard UI", "Forms"],
      githubUrl: "https://github.com/bhavanachinthala31-maker",
    },
    {
      id: "nibav-website",
      title: "Nibav Home Lifts — Web Platform",
      subtitle: "PRODUCTION WEBSITE · FRONTEND",
      category: "Frontend & 3D",
      description:
        "Contributed to frontend development and responsive UI implementation for Nibav's web platform—delivering polished landing experiences, product sections, and mobile-first performance.",
      tags: ["React", "Next.js", "JavaScript", "Tailwind CSS", "SEO"],
      githubUrl: "https://github.com/bhavanachinthala31-maker",
    },
    {
      id: "elite-website",
      title: "Elite Website — Frontend & UI",
      subtitle: "PRODUCTION WEBSITE · FRONTEND",
      category: "Frontend & 3D",
      description:
        "Developed responsive frontend pages and reusable UI components for the Elite website, focusing on clean visual hierarchy, fast load times, and cross-browser compatibility.",
      tags: ["React", "HTML5", "CSS3", "Tailwind CSS", "Responsive UI"],
      githubUrl: "https://github.com/bhavanachinthala31-maker",
    },
    {
      id: "web-recon-scanner",
      title: "Web Vulnerability & Recon Automation Scanner",
      subtitle: "OFFENSIVE SECURITY · RECON TOOL",
      category: "Cybersecurity & Recon",
      description:
        "Automated reconnaissance and misconfiguration scanner built to streamline bug bounty target enumeration—combining subdomain discovery, Nmap port probing, security header checks, and OWASP Top 10 surface mapping.",
      tags: ["Python", "Nmap", "OWASP Top 10", "Bash", "HTTPX"],
      githubUrl: "https://github.com/bhavanachinthala31-maker",
    },
    {
      id: "bug-bounty-writeups",
      title: "Bug Bounty & CTF Writeups Knowledge Base",
      subtitle: "SECURITY RESEARCH · ADVISORIES",
      category: "Cybersecurity & Recon",
      description:
        "Structured repository of ethical hacking methodologies, Burp Suite testing checklists, IDOR/XSS/Auth bypass case studies, and TryHackMe / Hack The Box walkthroughs with remediation guidance.",
      tags: ["Burp Suite", "OWASP Top 10", "TryHackMe", "HTB", "Wireshark"],
      githubUrl: "https://github.com/bhavanachinthala31-maker",
    },
  ] as ProjectItem[],

  // 6. Career, Security Track & Education
  career: [
    {
      role: "Frontend Developer",
      organization: "Nibav, Elite & Internal Platforms (CRM / QA Audit)",
      period: "Present",
      location: "Chennai, India",
      summary:
        "Built complete end-to-end UIs for enterprise CRM and QA Audit systems, and contributed frontend engineering to the Nibav and Elite websites with React, Next.js, TypeScript, and Tailwind CSS.",
      highlights: [
        {
          title: "CRM & QA Audit (Full UI)",
          detail: "Owned the complete frontend UI, workflows, tables & state management.",
        },
        {
          title: "Nibav & Elite Websites",
          detail: "Shipped responsive, SEO-friendly production pages and UI components.",
        },
        {
          title: "Web & API Pentesting",
          detail: "Testing auth, IDOR, XSS, SSRF & business logic flaws with Burp Suite.",
        },
        {
          title: "Network & CTF Labs",
          detail: "Packet & port analysis (Nmap, Wireshark) + TryHackMe / HTB labs.",
        },
      ],
      tags: ["React", "Next.js", "TypeScript", "Tailwind CSS", "UI Architecture"],
    },
    {
      role: "Ethical Hacker & Bug Bounty Researcher",
      organization: "Independent Security Research",
      period: "Ongoing",
      location: "Chennai, India",
      summary:
        "Conducting responsible vulnerability assessments on web applications and APIs, writing reproducible PoC reports, and sharpening offensive skills through hands-on CTF labs.",
      tags: ["OWASP Top 10", "Burp Suite", "Nmap", "Wireshark", "Bug Bounty"],
    },
  ] as CareerItem[],

  about: {
    bio: "I'm Bhavana ch, a Frontend Developer and Ethical Hacker based in Chennai, India. I've built complete UIs for CRM and QA Audit platforms, worked on the Nibav and Elite websites, and actively practice bug bounty hunting and web/network security.",
    education: "Computer Science & Cybersecurity Focus · Chennai, India",
    badges: [
      "CRM & QA Audit UI",
      "Nibav & Elite Web",
      "Ethical Hacker",
      "Bug Bounty Hunter",
    ],
  },
};
