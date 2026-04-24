import Image from "next/image";
import { profile } from "@/lib/data";
import Magnetic from "./Magnetic";
import TerminalPanel from "./TerminalPanel";
import TechMarquee from "./TechMarquee";

export default function Hero() {
  return (
    <section id="top" className="relative pt-28 md:pt-36 pb-16">
      <div className="container-wide relative">
        <div className="grid grid-cols-12 gap-6 md:gap-10">
          {/* LEFT: identity + copy */}
          <div className="col-span-12 lg:col-span-7 relative">
            {/* status pill */}
            <div
              className="inline-flex items-center gap-2.5 rounded-full border border-zinc-800 bg-zinc-900/50 backdrop-blur px-3 py-1.5 text-[11px] font-mono text-zinc-400 animate-fade-in"
            >
              <span className="dot-led" />
              <span>
                <span className="text-zinc-500">status:</span> building Curie @
                HealthArk · Ahmedabad
              </span>
            </div>

            {/* display name */}
            <h1
              className="mt-6 font-semibold tracking-tightest text-[clamp(3rem,8.4vw,7rem)] leading-[0.95] animate-fade-up"
            >
              <span className="block text-zinc-100">Akshay</span>
              <span className="block grad-text">Shiyani.</span>
            </h1>

            {/* role line */}
            <div
              className="mt-5 flex items-center gap-3 text-sm font-mono text-zinc-400 animate-fade-up"
              style={{ animationDelay: "120ms" }}
            >
              <span className="h-px w-8 bg-emerald-400/60" />
              <span>AI / ML Engineer</span>
              <span className="text-zinc-700">·</span>
              <span className="text-zinc-500">
                GenAI · RAG · Agentic Systems
              </span>
            </div>

            {/* headline */}
            <p
              className="mt-7 max-w-xl text-lg md:text-[21px] leading-[1.55] text-zinc-300 animate-fade-up"
              style={{ animationDelay: "220ms" }}
            >
              I build{" "}
              <span className="text-zinc-50 font-medium">
                production-grade AI systems
              </span>{" "}
              using LLMs, RAG pipelines, and{" "}
              <span className="text-zinc-50 font-medium">
                multi-agent architectures
              </span>{" "}
              — from ingestion to evaluation, end-to-end.
            </p>

            {/* CTAs */}
            <div
              className="mt-9 flex flex-wrap items-center gap-3 animate-fade-up"
              style={{ animationDelay: "340ms" }}
            >
              <Magnetic strength={0.25}>
                <a href="#projects" className="btn-primary group">
                  View Projects
                  <svg
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                    viewBox="0 0 16 16"
                    fill="none"
                  >
                    <path
                      d="M3 8h10m0 0L9 4m4 4L9 12"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </Magnetic>
              <Magnetic strength={0.2}>
                <a href="#contact" className="btn-ghost">
                  Contact Me
                </a>
              </Magnetic>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-200 transition-colors"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.87 10.92c.58.1.78-.25.78-.55v-2.1c-3.2.7-3.87-1.35-3.87-1.35-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.27.73-1.56-2.55-.3-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.08-.12-.3-.51-1.47.11-3.06 0 0 .97-.31 3.18 1.17.92-.26 1.9-.39 2.88-.4.98.01 1.96.14 2.88.4 2.21-1.48 3.18-1.17 3.18-1.17.62 1.59.23 2.76.11 3.06.73.8 1.18 1.82 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.15v3.18c0 .31.2.66.8.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                </svg>
                <span className="link-underline">github/akshays7804</span>
              </a>
            </div>

            {/* quick meta strip */}
            <div
              className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-5 max-w-2xl animate-fade-up"
              style={{ animationDelay: "460ms" }}
            >
              {[
                { k: "Focus", v: "Agentic AI · RAG" },
                { k: "Role", v: "AI/ML @ HealthArk" },
                { k: "Stack", v: "Python · React" },
                { k: "Open to", v: "AI / ML / LLMOps" },
              ].map((m) => (
                <div
                  key={m.k}
                  className="rounded-xl border border-zinc-800/70 bg-zinc-900/30 backdrop-blur px-3.5 py-3 transition-colors hover:border-zinc-700"
                >
                  <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                    {m.k}
                  </div>
                  <div className="mt-1 text-[13px] text-zinc-200">{m.v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: profile + terminal */}
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-5">
            {/* profile card */}
            <div
              className="relative rounded-2xl border border-zinc-800 bg-zinc-900/30 backdrop-blur p-5 animate-fade-up"
              style={{ animationDelay: "180ms" }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-px rounded-2xl"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(52,211,153,0.25), rgba(96,165,250,0.15) 40%, transparent 70%)",
                  WebkitMask:
                    "linear-gradient(#000,#000) content-box, linear-gradient(#000,#000)",
                  WebkitMaskComposite: "xor",
                  maskComposite: "exclude",
                  padding: "1px",
                }}
              />
              <div className="flex items-center gap-5">
                <div className="relative">
                  <div className="absolute -inset-2 rounded-full bg-gradient-to-br from-emerald-400/30 via-sky-400/15 to-transparent blur-xl" />
                  <div className="relative h-20 w-20 md:h-24 md:w-24 overflow-hidden rounded-full border border-zinc-800 bg-zinc-900">
                    <Image
                      src={profile.image}
                      alt={profile.name}
                      fill
                      priority
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                  <span className="absolute -right-1 -bottom-1 flex h-6 w-6 items-center justify-center rounded-full border border-zinc-800 bg-emerald-400 text-[10px] text-zinc-950 font-bold">
                    ✓
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">
                    AI/ML Engineer
                  </div>
                  <div className="mt-1 text-lg font-medium text-zinc-100 truncate">
                    Akshay Shiyani
                  </div>
                  <div className="mt-1 flex items-center gap-2 text-[12px] text-zinc-500">
                    <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M12 21s7-7.5 7-12a7 7 0 10-14 0c0 4.5 7 12 7 12z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                      <circle
                        cx="12"
                        cy="9"
                        r="2.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                    </svg>
                    Ahmedabad, India
                  </div>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-3 divide-x divide-zinc-800 border-t border-zinc-800 pt-4 -mx-5 px-5">
                {[
                  { k: "Experience", v: "4 months" },
                  { k: "Projects", v: "Multiple" },
                  { k: "CGPA", v: "8.9 / 10" },
                ].map((s, i) => (
                  <div key={s.k} className={`px-3 ${i === 0 ? "pl-0" : ""}`}>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                      {s.k}
                    </div>
                    <div className="mt-0.5 text-sm font-mono text-zinc-200">
                      {s.v}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* terminal */}
            <div
              className="animate-fade-up"
              style={{ animationDelay: "300ms" }}
            >
              <TerminalPanel />
            </div>
          </div>
        </div>
      </div>

      {/* tech marquee bottom */}
      <div className="mt-16 border-y border-zinc-900/80 bg-zinc-950/40 backdrop-blur-sm">
        <TechMarquee />
      </div>

      {/* scroll indicator */}
      <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-4 hidden md:flex flex-col items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-zinc-600">
        <span>scroll</span>
        <span className="relative block h-8 w-px bg-gradient-to-b from-zinc-700 to-transparent">
          <span className="absolute inset-x-[-2px] top-0 h-2 w-[5px] rounded-full bg-emerald-400 animate-float-slow" />
        </span>
      </div>
    </section>
  );
}
