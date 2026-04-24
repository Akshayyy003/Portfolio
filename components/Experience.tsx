import { experience } from "@/lib/data";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 md:py-40">
      <div className="container-wide">
        <Reveal>
          <div className="section-label">04 / Experience</div>
        </Reveal>

        <Reveal>
          <h2 className="mt-10 text-display-md font-semibold tracking-tight text-zinc-100 max-w-3xl">
            Where I'm currently{" "}
            <span className="grad-text">shipping production AI.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-12 gap-6">
          {/* left: timeline indicator column */}
          <Reveal className="hidden lg:block col-span-1">
            <div className="sticky top-28 flex flex-col items-center">
              <div className="relative flex h-5 w-5 items-center justify-center">
                <span className="absolute inset-0 rounded-full border-2 border-emerald-400 bg-[#05050a]" />
                <span className="relative h-2 w-2 rounded-full bg-emerald-400 animate-pulse-dot" />
                <span className="absolute inset-0 rounded-full border-2 border-emerald-400/40 animate-ping" />
              </div>
              <div className="mt-3 h-64 w-px bg-gradient-to-b from-emerald-400/60 via-zinc-700 to-transparent" />
              <div className="mt-3 rotate-180 [writing-mode:vertical-rl] text-[10px] font-mono uppercase tracking-[0.3em] text-zinc-600">
                current role
              </div>
            </div>
          </Reveal>

          {/* role card */}
          <div className="col-span-12 lg:col-span-11 space-y-6">
            {experience.map((role, i) => (
              <Reveal key={role.company} delay={i * 80}>
                <div className="card glow-border p-6 md:p-8 relative overflow-hidden">
                  {/* big company watermark */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-2 top-0 text-[140px] font-bold leading-none text-zinc-100/[0.02] select-none"
                  >
                    H.A
                  </div>

                  <div className="relative flex items-start justify-between gap-6 flex-wrap">
                    <div>
                      <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-emerald-400">
                        <span className="dot-led" />
                        currently
                      </div>
                      <h3 className="mt-3 text-2xl md:text-3xl font-semibold tracking-tight text-zinc-100">
                        {role.role}
                      </h3>
                      <div className="mt-2 flex items-center gap-2.5 text-sm text-zinc-400 flex-wrap">
                        <span className="text-emerald-400 font-medium">
                          {role.company}
                        </span>
                        <span className="text-zinc-700">·</span>
                        <span>{role.location}</span>
                      </div>
                    </div>
                    <div className="chip">{role.period}</div>
                  </div>

                  <p className="relative mt-5 text-[15px] leading-relaxed text-zinc-400 max-w-3xl">
                    {role.description}
                  </p>

                  <div className="relative mt-7">
                    <div className="eyebrow">// contributions</div>
                    <ul className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
                      {role.highlights.map((h, hi) => (
                        <li
                          key={h}
                          className="flex items-start gap-3 rounded-xl border border-zinc-800/60 bg-zinc-950/40 p-4 transition-all hover:border-emerald-400/30 hover:bg-zinc-900/40 hover:-translate-y-0.5"
                          style={{
                            animation: `fade-up 0.5s ${hi * 50}ms backwards cubic-bezier(0.22,1,0.36,1)`,
                          }}
                        >
                          <svg
                            className="mt-0.5 h-4 w-4 flex-none text-emerald-400"
                            viewBox="0 0 16 16"
                            fill="none"
                          >
                            <path
                              d="M3 8.5l3 3L13 4.5"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          <span className="text-[13.5px] leading-[1.65] text-zinc-300">
                            {h}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative mt-7 flex flex-wrap items-center gap-1.5">
                    {role.tech.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
