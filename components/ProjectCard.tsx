"use client";

import { useRef, useState } from "react";
import type { Project } from "@/lib/data";
import ArchitectureDiagram from "./ArchitectureDiagram";

type Tab = "architecture" | "code";

export default function ProjectCard({
  project,
  index = 0,
}: {
  project: Project;
  index?: number;
}) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<Tab>("architecture");
  const cardRef = useRef<HTMLElement | null>(null);

  const onMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--y", `${e.clientY - rect.top}px`);
  };

  const accent =
    index % 3 === 0
      ? "from-emerald-400/25"
      : index % 3 === 1
      ? "from-sky-400/25"
      : "from-violet-400/25";

  return (
    <article
      ref={cardRef}
      onMouseMove={onMouseMove}
      className="relative card glow-border overflow-hidden group"
    >
      {/* mouse-tracking radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(600px circle at var(--x,50%) var(--y,50%), rgba(52,211,153,0.08), transparent 40%)`,
        }}
      />

      {/* giant index in background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 -top-8 text-[160px] font-bold leading-none text-zinc-100/[0.02] select-none"
      >
        {project.index}
      </div>

      <div className="relative p-6 md:p-10">
        {/* header: index + title + metrics */}
        <div className="grid grid-cols-12 gap-6 items-start">
          <div className="col-span-12 lg:col-span-7">
            <div className="flex items-center gap-3">
              <div
                className={`relative flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-800 bg-gradient-to-br ${accent} to-transparent text-sm font-mono text-emerald-300`}
              >
                {project.index}
              </div>
              <div>
                <div className="text-[11px] font-mono uppercase tracking-widest text-zinc-500">
                  {project.role.split("—")[0].trim()}
                </div>
                <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-zinc-100">
                  {project.title}
                </h3>
              </div>
            </div>
            <p className="mt-3 text-[15px] md:text-base text-zinc-400 max-w-2xl">
              {project.tagline}
            </p>
          </div>

          {project.metrics && (
            <div className="col-span-12 lg:col-span-5 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-zinc-800/70 bg-zinc-950/50 px-3 py-2.5"
                >
                  <div className="text-[9px] font-mono uppercase tracking-widest text-zinc-500">
                    {m.label}
                  </div>
                  <div className="mt-0.5 text-sm font-mono text-zinc-100 tabular-nums">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* problem / solution */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.24em] text-zinc-500">
              <span className="h-px w-6 bg-rose-400/50" />
              Problem
            </div>
            <p className="mt-3 text-[14.5px] leading-[1.7] text-zinc-300">
              {project.problem}
            </p>
          </div>
          <div>
            <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.24em] text-zinc-500">
              <span className="h-px w-6 bg-emerald-400/60" />
              What I Built
            </div>
            <p className="mt-3 text-[14.5px] leading-[1.7] text-zinc-300">
              {project.solution}
            </p>
          </div>
        </div>

        {/* features grid */}
        <div className="mt-10">
          <div className="flex items-center justify-between">
            <div className="eyebrow">// key features</div>
            <div className="text-[11px] font-mono text-zinc-600">
              {project.features.length} · documented
            </div>
          </div>
          <ul className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
            {project.features.map((f, i) => (
              <li
                key={f.title}
                className="relative rounded-xl border border-zinc-800/70 bg-zinc-950/40 p-4 transition-all hover:border-emerald-400/30 hover:bg-zinc-900/40 hover:-translate-y-0.5"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-6 w-6 flex-none items-center justify-center rounded-md border border-zinc-800 bg-zinc-950 text-[10px] font-mono text-emerald-400">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-sm font-medium text-zinc-100">
                      {f.title}
                    </h4>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-zinc-400">
                      {f.description}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* stack */}
        <div className="mt-8 flex flex-wrap items-center gap-1.5">
          {project.stack.map((s) => (
            <span key={s} className="chip">
              {s}
            </span>
          ))}
        </div>

        {/* toggle */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="group/btn inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/60 px-4 py-2 text-sm text-zinc-200 transition-all hover:border-emerald-400/50 hover:text-emerald-300 hover:shadow-[0_0_30px_rgba(52,211,153,0.2)]"
          >
            <svg
              className={`h-3.5 w-3.5 transition-transform duration-500 ${
                open ? "rotate-90" : ""
              }`}
              viewBox="0 0 16 16"
              fill="none"
            >
              <path
                d="M6 3l5 5-5 5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {open ? "Hide technical depth" : "View architecture & code"}
            <span className="text-[10px] font-mono text-zinc-500 border-l border-zinc-800 pl-2 ml-1">
              {open ? "−" : "+"}
            </span>
          </button>
        </div>
      </div>

      {/* expandable */}
      <div
        className={`grid transition-[grid-template-rows] duration-700 ease-out ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="relative border-t border-zinc-800/80 bg-[#07070b]/60 backdrop-blur p-6 md:p-10">
            <div className="flex items-center gap-1 rounded-full border border-zinc-800 bg-zinc-900/50 p-1 w-fit">
              <button
                onClick={() => setTab("architecture")}
                className={`rounded-full px-3.5 py-1.5 text-xs font-mono transition-all ${
                  tab === "architecture"
                    ? "bg-zinc-950 text-emerald-300 shadow-[inset_0_0_0_1px_rgba(52,211,153,0.3)]"
                    : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                architecture
              </button>
              {project.codeSnippet && (
                <button
                  onClick={() => setTab("code")}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-mono transition-all ${
                    tab === "code"
                      ? "bg-zinc-950 text-emerald-300 shadow-[inset_0_0_0_1px_rgba(52,211,153,0.3)]"
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  code.snippet
                </button>
              )}
            </div>

            <div className="mt-6">
              {tab === "architecture" ? (
                <ArchitectureDiagram architecture={project.architecture} />
              ) : project.codeSnippet ? (
                <div className="rounded-xl border border-zinc-800 bg-[#08080c] overflow-hidden">
                  <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                    </div>
                    <span className="text-[11px] font-mono text-zinc-500">
                      {project.codeSnippet.caption}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-600">
                      {project.codeSnippet.language}
                    </span>
                  </div>
                  <pre className="p-4 md:p-5 overflow-x-auto text-[12.5px] leading-[1.75] font-mono text-zinc-300">
                    <code>{project.codeSnippet.code}</code>
                  </pre>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
