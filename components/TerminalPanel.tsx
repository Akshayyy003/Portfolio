"use client";

import { useEffect, useState } from "react";

type Line =
  | { kind: "prompt"; text: string }
  | { kind: "comment"; text: string }
  | { kind: "log"; text: string }
  | { kind: "ok"; text: string }
  | { kind: "json"; text: string };

const LINES: Line[] = [
  { kind: "prompt", text: "$ curie agent run --graph rag-multi-agent" },
  { kind: "comment", text: "→ compiling LangGraph state machine (4 nodes)" },
  { kind: "log", text: "▸ retrieve      pinecone top_k=8 namespace=doc-142" },
  { kind: "log", text: "▸ rerank        cohere-rerank cosine=0.84" },
  { kind: "log", text: "▸ reason        gpt-4o-mini tokens=1,284  cost=$0.0009" },
  { kind: "log", text: "▸ tool          knowledge_base.query  ok in 212ms" },
  { kind: "ok", text: "✓ trace 9f2a persisted · eval queued · stream → client" },
  {
    kind: "json",
    text:
      '{ "latency_ms": 842, "quality": 0.91, "cost_usd": 0.0009, "anomaly": false }',
  },
  { kind: "prompt", text: "$ _" },
];

const CLASSES: Record<Line["kind"], string> = {
  prompt: "text-emerald-400",
  comment: "text-zinc-500",
  log: "text-zinc-300",
  ok: "text-sky-400",
  json: "text-violet-300",
};

export default function TerminalPanel() {
  const [visible, setVisible] = useState(0);

  useEffect(() => {
    let i = 0;
    setVisible(0);
    const id = setInterval(() => {
      i += 1;
      if (i > LINES.length) {
        i = 0;
        setVisible(0);
        return;
      }
      setVisible(i);
    }, 650);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative rounded-2xl border border-zinc-800 bg-[#07070b]/80 backdrop-blur-xl overflow-hidden shadow-[0_20px_80px_-20px_rgba(0,0,0,0.8)]">
      {/* gradient border hover glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl"
        style={{
          background:
            "linear-gradient(130deg, rgba(52,211,153,0.15), transparent 40%, rgba(96,165,250,0.12) 85%)",
          mixBlendMode: "screen",
        }}
      />

      {/* header */}
      <div className="relative flex items-center justify-between border-b border-zinc-800 px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
        </div>
        <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">
          curie · agent.trace
        </div>
        <div className="flex items-center gap-1.5 text-[10px] font-mono text-zinc-500">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse-dot" />
          live
        </div>
      </div>

      {/* body */}
      <div className="relative p-4 md:p-5 h-[340px] overflow-hidden font-mono text-[12.5px] leading-[1.7]">
        <div className="space-y-[3px]">
          {LINES.slice(0, visible).map((line, i) => (
            <div
              key={`${visible}-${i}`}
              className={`term-line ${CLASSES[line.kind]}`}
              style={{ animationDelay: `${i * 30}ms` }}
            >
              {line.text}
            </div>
          ))}
          {visible > 0 && visible < LINES.length && (
            <div className="inline-block h-[1.2em] w-[7px] bg-emerald-400/80 animate-pulse-dot" />
          )}
        </div>

        {/* subtle scanline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            background:
              "repeating-linear-gradient(to bottom, transparent 0, transparent 3px, rgba(255,255,255,0.5) 3px, rgba(255,255,255,0.5) 4px)",
          }}
        />
      </div>

      {/* footer stats */}
      <div className="relative grid grid-cols-3 border-t border-zinc-800 divide-x divide-zinc-800 text-center">
        {[
          { k: "p95 Latency", v: "842ms" },
          { k: "Quality", v: "0.91" },
          { k: "Cost / trace", v: "$0.0009" },
        ].map((s) => (
          <div key={s.k} className="px-3 py-3">
            <div className="text-[9px] font-mono uppercase tracking-widest text-zinc-500">
              {s.k}
            </div>
            <div className="mt-0.5 text-xs font-mono text-zinc-200 tabular-nums">
              {s.v}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
