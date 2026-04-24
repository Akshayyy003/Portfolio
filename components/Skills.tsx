import { skills } from "@/lib/data";
import Reveal from "./Reveal";

const ICONS: Record<string, string> = {
  "AI / ML": "M4 6h16M4 12h16M4 18h10",
  GenAI: "M12 3l2.09 5.26L20 9.27l-4 3.9.94 5.83L12 16.5l-4.94 2.5L8 13.17l-4-3.9 5.91-1.01L12 3z",
  Backend: "M4 6h16v4H4zM4 14h16v4H4z",
  Frontend: "M4 4h16v12H4zM8 20h8",
  Tools: "M14.7 6.3a4 4 0 00-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 005.4-5.4l-2.6 2.6-2.3-2.3 2.6-2.6z",
};

const ACCENTS: Record<string, { from: string; text: string; ring: string }> = {
  "AI / ML": { from: "from-emerald-400/20", text: "text-emerald-400", ring: "hover:border-emerald-400/40" },
  GenAI: { from: "from-sky-400/20", text: "text-sky-400", ring: "hover:border-sky-400/40" },
  Backend: { from: "from-violet-400/20", text: "text-violet-400", ring: "hover:border-violet-400/40" },
  Frontend: { from: "from-amber-400/20", text: "text-amber-400", ring: "hover:border-amber-400/40" },
  Tools: { from: "from-rose-400/20", text: "text-rose-400", ring: "hover:border-rose-400/40" },
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 md:py-40">
      <div className="container-wide">
        <Reveal>
          <div className="section-label">03 / Skills</div>
        </Reveal>

        <Reveal>
          <div className="mt-10 grid grid-cols-12 gap-6 items-end">
            <h2 className="col-span-12 lg:col-span-8 text-display-md font-semibold tracking-tight text-zinc-100">
              The stack I reach for.{" "}
              <span className="text-zinc-500">
                Backend-heavy, AI-native, shipped in production.
              </span>
            </h2>
            <p className="col-span-12 lg:col-span-4 text-sm text-zinc-500 max-w-sm">
              Grouped by domain. Everything listed has been used in a real
              project — nothing aspirational.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-12 gap-4 md:gap-5">
          {Object.entries(skills).map(([category, items], i) => {
            const accent = ACCENTS[category] ?? ACCENTS["AI / ML"];
            const isLarge = category === "AI / ML" || category === "GenAI";
            return (
              <Reveal
                key={category}
                className={`col-span-12 ${
                  isLarge ? "md:col-span-6" : "md:col-span-4"
                }`}
                delay={i * 60}
              >
                <div
                  className={`card glow-border h-full p-6 md:p-7 transition-all ${accent.ring}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-gradient-to-br ${accent.from} to-transparent`}
                      >
                        <svg
                          className={`h-4 w-4 ${accent.text}`}
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <path
                            d={ICONS[category]}
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                      <div>
                        <h3 className="text-base font-medium text-zinc-100">
                          {category}
                        </h3>
                        <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">
                          {items.length} items
                        </div>
                      </div>
                    </div>
                    <div className="text-[10px] font-mono text-zinc-600">
                      0{i + 1}
                    </div>
                  </div>

                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {items.map((item, idx) => (
                      <li
                        key={item}
                        className="rounded-lg border border-zinc-800 bg-zinc-950/50 px-2.5 py-1 text-[12px] font-mono text-zinc-400 transition-all hover:-translate-y-0.5 hover:border-zinc-600 hover:bg-zinc-900 hover:text-zinc-100 cursor-default"
                        style={{
                          animation: `fade-up 0.5s ${idx * 40}ms backwards cubic-bezier(0.22,1,0.36,1)`,
                        }}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
