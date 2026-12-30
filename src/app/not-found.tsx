import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-obsidian px-4 text-center">
      <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
        {"// 404 — PAGE NOT FOUND"}
      </p>
      <h1 className="mt-3 font-syne text-4xl font-bold text-slate-100">
        Route not found
      </h1>
      <Link
        href="/"
        className="mt-6 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-obsidian transition hover:brightness-110"
      >
        Back to Home
      </Link>
    </div>
  );
}
