import type { Project } from "@/lib/data";

export default function ArchitectureDiagram({
  architecture,
}: {
  architecture: Project["architecture"];
}) {
  return (
    <div className="rounded-xl border border-zinc-800/80 bg-[#08080c]/80 p-5 md:p-6">
      <p className="text-[14px] leading-relaxed text-zinc-400">
        {architecture.summary}
      </p>

      <div className="mt-6 relative grid grid-cols-1 md:grid-cols-3 gap-4">
        {architecture.layers.map((layer, idx) => (
          <div key={layer.name} className="relative group">
            <div className="relative rounded-xl border border-zinc-800 bg-gradient-to-b from-zinc-900/50 to-zinc-950/50 p-4 transition-all group-hover:border-emerald-400/30 group-hover:shadow-[0_0_40px_-10px_rgba(52,211,153,0.4)]">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-md border border-emerald-400/30 bg-emerald-400/10 text-[10px] font-mono text-emerald-400">
                  {idx + 1}
                </span>
                <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-300">
                  {layer.name}
                </div>
              </div>

              <ul className="mt-3.5 space-y-1.5">
                {layer.nodes.map((node, ni) => (
                  <li
                    key={node}
                    className="relative flex items-center gap-2 rounded-lg border border-zinc-800/70 bg-zinc-950/60 px-3 py-2 text-[12px] text-zinc-300 transition-all hover:border-zinc-700 hover:bg-zinc-900/70 hover:translate-x-0.5"
                    style={{
                      animation: `fade-up 0.5s ${ni * 60}ms backwards cubic-bezier(0.22,1,0.36,1)`,
                    }}
                  >
                    <span className="h-1 w-1 flex-none rounded-full bg-emerald-400/70" />
                    <span className="flex-1 font-mono text-[11.5px]">
                      {node}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {idx < architecture.layers.length - 1 && (
              <div
                aria-hidden="true"
                className="hidden md:flex absolute -right-5 top-1/2 -translate-y-1/2 h-8 w-10 items-center justify-center z-10"
              >
                <svg
                  className="h-6 w-10 text-zinc-700"
                  viewBox="0 0 40 24"
                  fill="none"
                >
                  <defs>
                    <linearGradient id={`g-${idx}`} x1="0" x2="1" y1="0" y2="0">
                      <stop offset="0%" stopColor="rgba(113,113,122,0.6)" />
                      <stop offset="50%" stopColor="rgba(52,211,153,0.9)" />
                      <stop offset="100%" stopColor="rgba(113,113,122,0.6)" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M2 12 H32 M26 6 L32 12 L26 18"
                    stroke={`url(#g-${idx})`}
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {/* traveling dot */}
                <span
                  className="absolute h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]"
                  style={{
                    animation: "flow 3s ease-in-out infinite",
                    animationDelay: `${idx * 0.4}s`,
                    left: 0,
                  }}
                />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* legend */}
      <div className="mt-5 flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-zinc-600 border-t border-zinc-800 pt-4">
        <div className="flex items-center gap-2">
          <span className="h-1 w-1 rounded-full bg-emerald-400" />
          node
        </div>
        <div>data flow →</div>
        <div>{architecture.layers.length} layers</div>
      </div>
    </div>
  );
}
