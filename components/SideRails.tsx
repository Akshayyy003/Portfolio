"use client";

import { useEffect, useState } from "react";
import { profile } from "@/lib/data";

const SECTIONS = [
  { id: "top", label: "Intro" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

function useActiveSection() {
  const [active, setActive] = useState("top");
  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      Boolean
    ) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

function useClock() {
  const [now, setNow] = useState<string>("");
  useEffect(() => {
    const fmt = () =>
      new Intl.DateTimeFormat("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "Asia/Kolkata",
      }).format(new Date());
    setNow(fmt());
    const id = setInterval(() => setNow(fmt()), 15_000);
    return () => clearInterval(id);
  }, []);
  return now;
}

export function LeftRail() {
  const active = useActiveSection();
  return (
    <aside
      aria-hidden="true"
      className="fixed left-0 top-0 z-30 hidden lg:flex h-screen w-16 flex-col items-center justify-between py-8 pointer-events-none"
    >
      {/* top mark */}
      <div className="pointer-events-auto">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950/60 backdrop-blur text-[11px] font-mono text-emerald-400">
          AS
        </div>
      </div>

      {/* middle: section dots */}
      <nav className="pointer-events-auto flex flex-col items-center gap-4">
        {SECTIONS.map((s) => {
          const isActive = active === s.id;
          return (
            <a
              key={s.id}
              href={`#${s.id}`}
              aria-label={s.label}
              className="group relative flex h-6 w-6 items-center justify-center"
            >
              <span
                className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? "bg-emerald-400 w-6 shadow-[0_0_10px_rgba(52,211,153,0.7)]"
                    : "bg-zinc-700 group-hover:bg-zinc-400"
                }`}
              />
              <span className="absolute left-8 whitespace-nowrap rounded-md border border-zinc-800 bg-zinc-950/80 backdrop-blur px-2 py-1 text-[10px] font-mono text-zinc-300 opacity-0 translate-x-[-4px] transition-all group-hover:opacity-100 group-hover:translate-x-0">
                {s.label}
              </span>
            </a>
          );
        })}
      </nav>

      {/* bottom: vertical label */}
      <div className="pointer-events-auto flex items-center gap-2 rotate-180 [writing-mode:vertical-rl] text-[10px] font-mono uppercase tracking-[0.3em] text-zinc-600">
        <span className="h-1 w-1 rounded-full bg-emerald-400 animate-pulse-dot" />
        shipping — v2026
      </div>
    </aside>
  );
}

export function RightRail() {
  const clock = useClock();
  return (
    <aside
      aria-hidden="true"
      className="fixed right-0 top-0 z-30 hidden lg:flex h-screen w-16 flex-col items-center justify-between py-8 pointer-events-none"
    >
      {/* top: clock */}
      <div className="pointer-events-auto flex flex-col items-center gap-2">
        <div className="rounded-xl border border-zinc-800 bg-zinc-950/60 backdrop-blur px-2 py-2 text-center">
          <div className="text-[9px] font-mono uppercase tracking-widest text-zinc-500">
            IST
          </div>
          <div className="mt-0.5 text-xs font-mono text-zinc-200 tabular-nums">
            {clock || "—"}
          </div>
        </div>
      </div>

      {/* middle: rotated name */}
      <div className="pointer-events-auto [writing-mode:vertical-rl] rotate-180 text-[10px] font-mono uppercase tracking-[0.4em] text-zinc-600">
        akshay · shiyani
      </div>

      {/* bottom: socials */}
      <div className="pointer-events-auto flex flex-col items-center gap-3">
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950/60 backdrop-blur text-zinc-400 transition-all hover:text-emerald-400 hover:border-emerald-400/40 hover:-translate-y-0.5"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.87 10.92c.58.1.78-.25.78-.55v-2.1c-3.2.7-3.87-1.35-3.87-1.35-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.27.73-1.56-2.55-.3-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.08-.12-.3-.51-1.47.11-3.06 0 0 .97-.31 3.18 1.17.92-.26 1.9-.39 2.88-.4.98.01 1.96.14 2.88.4 2.21-1.48 3.18-1.17 3.18-1.17.62 1.59.23 2.76.11 3.06.73.8 1.18 1.82 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.15v3.18c0 .31.2.66.8.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
          </svg>
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950/60 backdrop-blur text-zinc-400 transition-all hover:text-emerald-400 hover:border-emerald-400/40 hover:-translate-y-0.5"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M4 4h4v16H4zM6 2.2a1.8 1.8 0 100 3.6 1.8 1.8 0 000-3.6zM10 8h3.8v2.2h.1c.5-1 1.8-2.2 3.8-2.2 4 0 4.8 2.6 4.8 6v6H19v-5.5c0-1.3 0-3-1.9-3s-2.2 1.5-2.2 3V20H11V8z" />
          </svg>
        </a>
        <a
          href={`mailto:${profile.email}`}
          aria-label="Email"
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950/60 backdrop-blur text-zinc-400 transition-all hover:text-emerald-400 hover:border-emerald-400/40 hover:-translate-y-0.5"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none">
            <path
              d="M4 6.5h16v11H4zM4 7l8 6 8-6"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
        <div className="h-8 w-px bg-zinc-800" />
        <div className="dot-led" />
      </div>
    </aside>
  );
}
