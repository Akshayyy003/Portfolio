import Reveal from "./Reveal";

const PILLARS = [
  {
    n: "01",
    title: "Production-first",
    body: "Systems that survive real traffic — retries, rate limits, audit trails, and cost guardrails. Not Jupyter demos.",
  },
  {
    n: "02",
    title: "Systems thinking",
    body: "From ingestion to vector retrieval to agent orchestration — each layer has clear boundaries, schemas, and failure modes.",
  },
  {
    n: "03",
    title: "Cost-aware",
    body: "Deterministic sampling, in-memory caches, monthly snapshots, WMA forecasting — the kind of design that keeps LLM bills sane.",
  },
];

const CAPS = [
  { k: "Agent Graphs", v: "LangGraph · multi-node · streaming" },
  { k: "Retrieval", v: "Pinecone · embed-3-large · rerank" },
  { k: "Observability", v: "Langfuse · LLM-as-Judge · forecasting" },
  { k: "FinOps", v: "multi-provider · snapshots · alerts" },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-40">
      <div className="container-wide">
        <Reveal>
          <div className="section-label">01 / About</div>
        </Reveal>

        {/* Bento grid */}
        <div className="mt-10 grid grid-cols-12 auto-rows-auto gap-4 md:gap-5">
          {/* Big statement */}
          <Reveal className="col-span-12 lg:col-span-8">
            <div className="card glow-border p-7 md:p-10 h-full">
              <div className="eyebrow">Engineer · Builder · Shipper</div>
              <h2 className="mt-4 text-display-md font-semibold tracking-tight text-zinc-100">
                I ship{" "}
                <span className="grad-text">end-to-end AI systems</span> —
                not prototypes.
              </h2>
              <p className="mt-6 max-w-2xl text-[17px] leading-[1.7] text-zinc-400">
                My focus is the full lifecycle: document ingestion, vector
                retrieval, agent orchestration, evaluation, observability, and
                governance. I care about the parts that decide whether an LLM
                feature holds up in production — sampling, caching, schema
                design, cost tracking, and the UI that makes all of it
                operable by non-engineers.
              </p>
              <p className="mt-4 max-w-2xl text-[15px] leading-[1.7] text-zinc-500">
                Currently building Curie — a multi-agent RAG platform — at
                HealthArk Insights. Deeply interested in LLMOps, evaluation
                harnesses, and scalable, cost-efficient AI architectures.
              </p>

              <div className="mt-8 flex items-center gap-3 text-xs font-mono text-zinc-500">
                <span className="dot-led" />
                <span>currently online · {`idx://ahmedabad`}</span>
                <span className="text-zinc-700">·</span>
                <span>
                  open to <span className="text-emerald-400">full-time</span>{" "}
                  roles
                </span>
              </div>
            </div>
          </Reveal>

          {/* Stats card */}
          <Reveal className="col-span-12 lg:col-span-4" delay={80}>
            <div className="card p-6 h-full flex flex-col">
              <div className="eyebrow">// by the numbers</div>
              <div className="mt-4 space-y-5 flex-1">
                {[
                  { v: "75+", k: "REST endpoints across production APIs" },
                  { v: "3", k: "end-to-end AI platforms shipped" },
                  { v: "15+", k: "Firestore / data collections modeled" },
                  { v: "$0", k: "operating cost — runs on free tier" },
                ].map((s) => (
                  <div
                    key={s.k}
                    className="flex items-baseline justify-between gap-4 border-b border-zinc-800/60 pb-4 last:border-0"
                  >
                    <div className="text-3xl font-semibold text-zinc-100 tabular-nums">
                      {s.v}
                    </div>
                    <div className="text-[11px] font-mono text-zinc-500 text-right max-w-[180px]">
                      {s.k}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Three pillars */}
          {PILLARS.map((p, i) => (
            <Reveal
              key={p.n}
              className="col-span-12 md:col-span-4"
              delay={i * 70 + 80}
            >
              <div className="card glow-border p-6 md:p-7 h-full group">
                <div className="flex items-start justify-between">
                  <div className="flex h-8 w-8 items-center justify-center rounded-md border border-zinc-800 bg-zinc-950 text-[11px] font-mono text-emerald-400">
                    {p.n}
                  </div>
                  <svg
                    className="h-4 w-4 text-zinc-700 transition-all group-hover:text-emerald-400 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    viewBox="0 0 16 16"
                    fill="none"
                  >
                    <path
                      d="M5 11L11 5M11 5H6M11 5V10"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3 className="mt-5 text-lg font-medium text-zinc-100">
                  {p.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-zinc-400">
                  {p.body}
                </p>
              </div>
            </Reveal>
          ))}

          {/* Capabilities row */}
          <Reveal className="col-span-12" delay={280}>
            <div className="card p-6 md:p-7">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div className="eyebrow">// what I build</div>
                <div className="text-[11px] font-mono text-zinc-600">
                  4 primary capability domains
                </div>
              </div>
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {CAPS.map((c) => (
                  <div
                    key={c.k}
                    className="group rounded-xl border border-zinc-800/70 bg-zinc-950/40 p-4 transition-all hover:border-emerald-400/40 hover:bg-zinc-900/60 hover:-translate-y-0.5"
                  >
                    <div className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 group-hover:shadow-[0_0_8px_rgba(52,211,153,0.7)]" />
                      <div className="text-sm font-medium text-zinc-100">
                        {c.k}
                      </div>
                    </div>
                    <div className="mt-2 text-[12px] font-mono text-zinc-500">
                      {c.v}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
