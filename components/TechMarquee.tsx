const TECH = [
  "Python",
  "FastAPI",
  "LangGraph",
  "LangChain",
  "Pinecone",
  "OpenAI",
  "Anthropic",
  "Gemini",
  "Langfuse",
  "Redis",
  "Firestore",
  "Azure Blob",
  "React",
  "TypeScript",
  "Next.js",
  "Tailwind",
  "Docker",
  "XGBoost",
  "LightGBM",
  "DuckDB",
  "Streamlit",
  "Recharts",
  "APScheduler",
  "Pydantic",
];

export default function TechMarquee({
  reverse = false,
  className = "",
}: {
  reverse?: boolean;
  className?: string;
}) {
  const items = [...TECH, ...TECH];
  return (
    <div className={`marquee py-3 ${className}`}>
      <div className={`marquee-track ${reverse ? "marquee-track--reverse" : ""}`}>
        {items.map((t, i) => (
          <span
            key={`${t}-${i}`}
            className="flex items-center gap-3 text-sm font-mono text-zinc-500 whitespace-nowrap"
          >
            <span className="text-emerald-400/70">◆</span>
            <span className="hover:text-zinc-200 transition-colors">{t}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
