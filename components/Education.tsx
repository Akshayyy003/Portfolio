import { education } from "@/lib/data";
import Reveal from "./Reveal";

export default function Education() {
  return (
    <section id="education" className="relative py-20 md:py-28">
      <div className="container-wide">
        <Reveal>
          <div className="section-label">05 / Education</div>
        </Reveal>

        <div className="mt-10 grid grid-cols-12 gap-4 md:gap-5">
          <Reveal className="col-span-12 lg:col-span-8">
            <div className="card glow-border p-6 md:p-8 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 -top-10 text-[130px] font-bold leading-none text-zinc-100/[0.02] select-none"
              >
                B.Tech
              </div>

              <div className="relative flex items-start justify-between gap-6 flex-wrap">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 flex-none items-center justify-center rounded-xl border border-zinc-800 bg-gradient-to-br from-violet-400/20 to-transparent text-violet-300">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M3 9.5L12 4l9 5.5-9 5.5-9-5.5z"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M7 12v5a5 5 0 0010 0v-5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-semibold text-zinc-100">
                      {education.degree}
                    </h3>
                    <div className="mt-1.5 text-sm text-zinc-400">
                      <span className="text-emerald-400 font-medium">
                        {education.school}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="chip">{education.period}</span>
                </div>
              </div>

              <div className="relative mt-7 grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { k: "Degree", v: "B.Tech" },
                  { k: "Branch", v: "Computer Science" },
                  { k: "CGPA", v: education.cgpa },
                  { k: "Cohort", v: "2023–2026" },
                ].map((s) => (
                  <div
                    key={s.k}
                    className="rounded-xl border border-zinc-800/70 bg-zinc-950/50 px-3.5 py-3"
                  >
                    <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">
                      {s.k}
                    </div>
                    <div className="mt-1 text-sm font-mono text-zinc-100">
                      {s.v}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal className="col-span-12 lg:col-span-4" delay={80}>
            <div className="card p-6 md:p-7 h-full">
              <div className="eyebrow">// relevant coursework</div>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {education.coursework.map((c, i) => (
                  <li
                    key={c}
                    className="rounded-lg border border-zinc-800 bg-zinc-950/50 px-2.5 py-1 text-[12px] font-mono text-zinc-400 transition-all hover:border-emerald-400/30 hover:text-zinc-100"
                    style={{
                      animation: `fade-up 0.5s ${i * 50}ms backwards cubic-bezier(0.22,1,0.36,1)`,
                    }}
                  >
                    {c}
                  </li>
                ))}
              </ul>

              <div className="mt-6 rounded-lg border border-zinc-800 bg-zinc-950/40 p-4">
                <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">
                  Languages
                </div>
                <div className="mt-2 space-y-1.5 text-[12.5px] text-zinc-300 font-mono">
                  <div className="flex justify-between">
                    <span>English</span>
                    <span className="text-zinc-500">Professional</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Hindi</span>
                    <span className="text-zinc-500">Fluent</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Gujarati</span>
                    <span className="text-zinc-500">Native</span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
