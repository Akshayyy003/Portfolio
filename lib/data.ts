export const profile = {
  name: "Akshay Shiyani",
  role: "AI/ML Engineer",
  location: "Ahmedabad, India",
  email: "akshaymaheta3@gmail.com",
  phone: "+91 9624420209",
  github: "https://github.com/akshays7804",
  linkedin: "https://linkedin.com/in/akshayshiyani",
  image: "/akshay.jpg",
  headline:
    "I build production-grade AI systems using LLMs, RAG, and multi-agent architectures.",
  subheadline:
    "Full-stack AI/ML engineer focused on taking GenAI from prototype to production — agentic workflows, observability, and cost-efficient deployment.",
};

export const education = {
  degree: "B.Tech in Computer Science",
  school: "Maharaja Sayajirao University of Baroda",
  schoolShort: "MSU Baroda",
  period: "2023 — 2026",
  cgpa: "8.9 / 10",
  coursework: [
    "Machine Learning",
    "Deep Learning",
    "NLP",
    "Data Structures & Algorithms",
    "Database Systems",
    "Probability & Statistics",
  ],
};

export type Project = {
  id: string;
  index: string;
  title: string;
  tagline: string;
  problem: string;
  solution: string;
  role: string;
  features: { title: string; description: string }[];
  stack: string[];
  metrics?: { label: string; value: string }[];
  architecture: {
    summary: string;
    layers: { name: string; nodes: string[] }[];
  };
  codeSnippet?: { language: string; code: string; caption: string };
};

export const projects: Project[] = [
  {
    id: "curie",
    index: "01",
    title: "Curie",
    tagline: "Agentic AI Platform with RAG, Memory & Multi-Agent Workflows",
    role: "Full-Stack AI Engineer — End-to-End Ownership",
    problem:
      "Enterprise teams need an in-house AI assistant that can reason over private knowledge, orchestrate multi-step workflows, and stay governable — while remaining cost-transparent and compliant. Off-the-shelf tools stop at chat; real production requires ingestion pipelines, lifecycle controls, and organization-wide access policies.",
    solution:
      "Curie is a production agentic AI platform that wraps a full RAG pipeline, LangGraph-based multi-agent workflows, persistent memory, and an enterprise admin console. It ingests heterogeneous documents, vectorizes them under per-document namespaces, and serves real-time streaming responses — all while tracking per-provider costs and enforcing module-level RBAC.",
    features: [
      {
        title: "Document Ingestion → Embeddings → Retrieval",
        description:
          "PDF / DOCX / PPTX / TXT / CSV / MD ingested via admin approval workflow, chunked to 4K tokens, embedded with OpenAI text-embedding-3-large in 50-chunk batches, and upserted to Pinecone under per-document namespaces.",
      },
      {
        title: "LangGraph Multi-Agent Workflows",
        description:
          "Stateful agent graphs coordinate retrieval, tool-use, and synthesis. Each node is independently observable and replayable — enabling controlled reasoning over private knowledge.",
      },
      {
        title: "Real-Time Streaming Responses",
        description:
          "Token-level streaming over Server-Sent Events with back-pressure handling — chat UX feels instant even when the pipeline spans retrieval, tool calls, and LLM generation.",
      },
      {
        title: "Multi-Provider LLM FinOps",
        description:
          "Aggregates spend across OpenAI, Anthropic, LangSmith, Azure, and Brevo. Monthly cost snapshots survive provider retention limits; budget utilization charts and threshold alerts ship out-of-the-box.",
      },
      {
        title: "AES-256-GCM Encrypted API-Key Vault",
        description:
          "Keys encrypted at rest in Firestore, decrypted only in-memory, and surfaced to the UI as masked tokens. Every mutation is captured in an immutable audit log via a decorator-driven pattern.",
      },
      {
        title: "Governance & Access Control",
        description:
          "10-tier designation hierarchy with per-designation token quotas, module-level permission matrix, approval workflows for tool requests and KB uploads, and in-app notifications across 6 event types.",
      },
    ],
    stack: [
      "Python",
      "FastAPI",
      "Pydantic v2",
      "LangGraph",
      "LangChain",
      "OpenAI",
      "Anthropic",
      "Pinecone",
      "Firestore",
      "Redis",
      "Azure Blob",
      "APScheduler",
      "React 18",
      "TypeScript",
      "Redux Toolkit",
      "Tailwind",
      "Recharts",
    ],
    metrics: [
      { label: "REST Endpoints", value: "50+" },
      { label: "Dashboard Pages", value: "12" },
      { label: "Firestore Collections", value: "15" },
      { label: "Chunk Budget", value: "4K tok" },
    ],
    architecture: {
      summary:
        "Event-driven, three-tier architecture with agent orchestration at the core. Admin surface writes to Firestore; the ingestion worker pulls from Azure Blob, vectorizes, and fans out to Pinecone. The agent runtime (LangGraph) queries Pinecone + tools on each turn.",
      layers: [
        {
          name: "Ingestion Layer",
          nodes: [
            "Azure Blob (raw uploads)",
            "PDF / DOCX / PPTX parsers",
            "Chunker (4K tokens)",
            "OpenAI Embeddings",
            "Pinecone upsert (namespaced)",
          ],
        },
        {
          name: "Agent Runtime",
          nodes: [
            "LangGraph state machine",
            "Retriever node (Pinecone)",
            "Tool nodes (8 tools)",
            "LLM node (OpenAI / Claude)",
            "Memory store (Redis)",
          ],
        },
        {
          name: "Governance Layer",
          nodes: [
            "RBAC (3 tiers)",
            "Token-quota lifecycle",
            "API-key vault (AES-256-GCM)",
            "Audit log (immutable)",
            "FinOps aggregator",
          ],
        },
      ],
    },
    codeSnippet: {
      language: "python",
      caption: "LangGraph agent node — retrieval + tool routing",
      code: `@graph.node("retrieve")
async def retrieve(state: AgentState) -> AgentState:
    query_vec = await embed(state.query)
    hits = await pinecone.query(
        vector=query_vec,
        namespace=state.doc_namespace,
        top_k=8,
    )
    state.context = rerank(hits, state.query)
    return state

graph.add_edge("retrieve", "reason")
graph.add_conditional_edges(
    "reason",
    route=lambda s: "tool" if s.wants_tool else "synthesize",
)`,
    },
  },
  {
    id: "llm-observability",
    index: "02",
    title: "LLM Observability Platform",
    tagline: "Cost, Latency, Evaluation & Anomaly Detection for LLM Traffic",
    role: "Full-Stack AI/ML Engineer — End-to-End Ownership",
    problem:
      "Teams shipping LLMs in production have no visibility into cost drift, quality regressions, or latency anomalies. Existing tools stop at basic tracing — there is no automated evaluation, forecasting, or governance. A 2x cost spike or a silent quality drop can go unnoticed for weeks.",
    solution:
      "A production-style platform that extends Langfuse with an intelligence layer: scheduled ETL over traces, LLM-as-Judge evaluation with deterministic sampling, Z-score anomaly detection, weighted moving-average cost forecasting, and governance (budgets, per-user token limits, model allow-lists). Multi-provider: OpenAI, Anthropic, Gemini, local.",
    features: [
      {
        title: "Cost Tracking (Multi-Provider)",
        description:
          "Unified pricing engine across GPT-4o, Claude Opus/Sonnet/Haiku, Gemini 1.5, and local models. Per-trace USD cost computed from token counts, rolled up to project / user / model granularity.",
      },
      {
        title: "Latency Monitoring",
        description:
          "p50 / p95 / p99 tracked per model and provider. Day-over-day percentage-change detection surfaces regressions before they hit users.",
      },
      {
        title: "LLM-as-Judge Evaluation",
        description:
          "Gemini Flash scores 10% of traces (deterministic hash-mod sampling) on correctness, relevance, hallucination, and toxicity. Composite weighted score (0.4·C + 0.4·R + 0.1·(1−H) + 0.1·(1−T)) drives quality dashboards.",
      },
      {
        title: "Anomaly Detection",
        description:
          "Z-score detector (threshold ≥ 2.5) for daily cost spikes and latency degradation. Alerts fire to Slack / Discord webhooks with cooldown-based deduplication.",
      },
      {
        title: "Cost Forecasting",
        description:
          "Weighted moving average (7-day window, weights [1,1,1,1,2,2,3]) with standard-deviation confidence bands projects 7-day and 30-day spend. Simpler than Prophet; precise enough for short horizons.",
      },
      {
        title: "Governance & Alerting",
        description:
          "Per-project monthly budgets, per-user daily/monthly token limits, model allow-lists, and real-time utilization. Webhooks fire on budget thresholds, cost spikes, latency degradation, and error-rate elevation.",
      },
    ],
    stack: [
      "Python 3.12",
      "FastAPI",
      "Pydantic v2",
      "Langfuse",
      "Gemini Flash",
      "OpenAI",
      "Anthropic",
      "Firestore",
      "APScheduler",
      "React 19",
      "TypeScript",
      "TanStack Query",
      "Recharts",
      "Tailwind",
    ],
    metrics: [
      { label: "REST Endpoints", value: "25+" },
      { label: "ETL Cadence", value: "5 min" },
      { label: "Eval Sampling", value: "10%" },
      { label: "Anomaly Z-Score", value: "≥ 2.5" },
    ],
    architecture: {
      summary:
        "Three-tier: Langfuse Cloud → FastAPI intelligence layer → React dashboard. Designed to run on free-tier cloud for 200–300 users, with a clean upgrade path to production scale.",
      layers: [
        {
          name: "Trace Pipeline",
          nodes: [
            "Langfuse (source)",
            "APScheduler poll (5 min)",
            "Transform → Firestore",
            "In-memory analytics cache",
          ],
        },
        {
          name: "Intelligence Layer",
          nodes: [
            "Cost calculator (multi-provider)",
            "Z-score anomaly detector",
            "WMA forecaster (7/30d)",
            "LLM-as-Judge (Gemini Flash)",
            "Alerting (Slack / Discord)",
          ],
        },
        {
          name: "Dashboard",
          nodes: [
            "KPI cards (MTD cost, reqs)",
            "Trace explorer (filterable)",
            "Cost trend + forecast chart",
            "Model / provider breakdown",
            "Governance panel",
          ],
        },
      ],
    },
    codeSnippet: {
      language: "python",
      caption: "Deterministic LLM-as-Judge sampling",
      code: `def should_evaluate(trace_id: str, rate: float = 0.10) -> bool:
    """Stable sampling — same trace always yields same decision."""
    h = hashlib.sha256(trace_id.encode()).hexdigest()
    return (int(h[:8], 16) / 0xFFFFFFFF) < rate

def composite_score(c: float, r: float, h: float, t: float) -> float:
    return 0.4 * c + 0.4 * r + 0.1 * (1 - h) + 0.1 * (1 - t)

def is_anomaly(series: list[float], value: float) -> bool:
    mu, sigma = statistics.mean(series), statistics.stdev(series)
    return sigma > 0 and abs((value - mu) / sigma) >= 2.5`,
    },
  },
  {
    id: "ml-prediction-system",
    index: "03",
    title: "Pandemic Risk ML System",
    tagline: "End-to-End ML Pipeline — XGBoost, LightGBM & Streamlit",
    role: "ML Engineer — End-to-End Ownership",
    problem:
      "Public-health response requires fast, interpretable signals about where cases, hospitalizations, and regional risk are accelerating. Raw open-data is fragmented across 15+ tables — epidemiology, mobility, vaccinations, government response, search trends. The challenge: turn that into a decision-ready prediction platform, recall-first.",
    solution:
      "A full ML pipeline on Google's Open COVID-19 dataset: DuckDB warehouse → dim+fact analytical mart → time-aware feature engineering → 9 trained models across 3 problems → multi-page Streamlit dashboard. Best model hits ROC-AUC 0.9998 with recall 0.999 at calibrated thresholds.",
    features: [
      {
        title: "Data Pipeline (DuckDB Warehouse)",
        description:
          "15+ CSV sources (epidemiology, hospitalizations, vaccinations, mobility, government response, weather, demographics, age/sex breakdowns, search trends) ingested into a DuckDB warehouse with a data-quality audit (missingness, duplicate-grain, Jaccard key overlap).",
      },
      {
        title: "Feature Engineering",
        description:
          "7-day rolling windows, week-over-week growth, lagged mobility / stringency variables, per-100k normalization, and composite search-symptom indices (respiratory, flu-like, taste/smell-loss, GI) synthesized from 30+ search signals. Time-ordered splits prevent leakage.",
      },
      {
        title: "Models: XGBoost, LightGBM, Random Forest",
        description:
          "9 trained models across 3 problems — new-case surge, hospitalization surge, high-risk region. Hyperparameter tuning, time-based CV, threshold calibration for public-health recall.",
      },
      {
        title: "Streamlit Dashboard",
        description:
          "Multi-page app with EDA module (10+ interactive Plotly charts: geo heatmaps, trend accelerators, mobility-lag analysis, policy overlay, age-group mortality) and an ML module that runs all three algorithms side-by-side and returns HIGH/LOW risk with calibrated probability.",
      },
      {
        title: "Recall-First Threshold Tuning",
        description:
          "For public-health decision support, false negatives are costly. Decision thresholds tuned per problem to maximize recall subject to precision floor — producing a deployable model, not just a leaderboard number.",
      },
    ],
    stack: [
      "Python",
      "pandas",
      "NumPy",
      "scikit-learn",
      "XGBoost",
      "LightGBM",
      "DuckDB",
      "SQL",
      "Streamlit",
      "Plotly",
      "joblib",
    ],
    metrics: [
      { label: "Hospitalization ROC-AUC", value: "0.9998" },
      { label: "New-Case Recall", value: "0.93" },
      { label: "High-Risk ROC-AUC", value: "0.851" },
      { label: "Regions Covered", value: "200+" },
    ],
    architecture: {
      summary:
        "Medallion-style ML pipeline: raw CSV → DuckDB staging → dim+fact marts → feature store → trained models (joblib) → Streamlit serving layer. Caching via st.cache_data / st.cache_resource keeps the app responsive on 3 years of daily data.",
      layers: [
        {
          name: "Data Layer",
          nodes: [
            "15+ raw CSV sources",
            "DuckDB warehouse",
            "Data-quality audit",
            "Dim + fact marts",
          ],
        },
        {
          name: "Feature & Model Layer",
          nodes: [
            "Rolling / lag features",
            "Per-100k normalization",
            "Search-symptom indices",
            "XGBoost / LightGBM / RF",
            "Threshold calibration",
          ],
        },
        {
          name: "Serving Layer",
          nodes: [
            "joblib model store",
            "Streamlit multi-page app",
            "Plotly charts (10+)",
            "Prediction engine (3 models ||)",
          ],
        },
      ],
    },
    codeSnippet: {
      language: "python",
      caption: "Time-aware feature engineering + threshold tuning",
      code: `def add_time_features(df: pd.DataFrame) -> pd.DataFrame:
    df = df.sort_values(["location_key", "date"])
    grp = df.groupby("location_key")
    df["cases_ma7"]  = grp["new_cases"].transform(lambda x: x.rolling(7).mean())
    df["cases_wow"]  = grp["new_cases"].pct_change(7)
    df["mob_lag7"]   = grp["mobility_index"].shift(7)
    df["per_100k"]   = df["new_cases"] / df["population"] * 1e5
    return df

def tune_recall_threshold(y_true, y_proba, min_precision=0.35):
    best = 0.5
    for t in np.arange(0.05, 0.95, 0.01):
        pred = (y_proba >= t).astype(int)
        if precision_score(y_true, pred) >= min_precision:
            if recall_score(y_true, pred) > recall_score(y_true, (y_proba >= best)):
                best = t
    return best`,
    },
  },
];

export const skills = {
  "AI / ML": [
    "LLMs (GPT-4o, Claude, Gemini)",
    "Multi-Agent Systems",
    "LangGraph",
    "LangChain",
    "Prompt Engineering",
    "LLM-as-Judge",
    "XGBoost",
    "LightGBM",
    "scikit-learn",
    "Feature Engineering",
  ],
  GenAI: [
    "RAG Pipelines",
    "Vector Databases (Pinecone)",
    "Embeddings (text-embedding-3-large)",
    "Langfuse / LangSmith",
    "LLM Observability",
    "LLMOps",
    "Cost Forecasting",
    "Anomaly Detection",
  ],
  Backend: [
    "Python 3.12",
    "FastAPI",
    "Pydantic v2",
    "Async I/O",
    "Redis",
    "REST / OpenAPI",
    "Firestore",
    "Firebase Admin SDK",
    "APScheduler",
    "JWT / RBAC",
    "AES-256-GCM",
  ],
  Frontend: [
    "React 18/19",
    "TypeScript",
    "Next.js",
    "Redux Toolkit",
    "TanStack Query",
    "Tailwind CSS",
    "Recharts",
    "Vite",
  ],
  Tools: [
    "Docker",
    "Git",
    "DuckDB",
    "SQL",
    "Streamlit",
    "Plotly",
    "Azure Blob",
    "Vercel",
    "Render",
  ],
};

export const experience = [
  {
    role: "AI/ML Intern",
    company: "HealthArk Insights",
    location: "Ahmedabad, India",
    period: "Jan 2026 — Present",
    description:
      "Shipping production GenAI systems end-to-end — from the RAG ingestion pipeline and vector store design on the backend, to the admin consoles that make them governable on the frontend.",
    highlights: [
      "Architected and shipped Curie — a RAG-based agentic AI admin platform with 50+ FastAPI endpoints, LangGraph workflows, and a 12-page React admin UI.",
      "Designed a multi-provider LLM FinOps layer aggregating cost across OpenAI, Anthropic, LangSmith, Azure, and Brevo with monthly snapshots and budget alerts.",
      "Built an AES-256-GCM encrypted API-key vault with immutable decorator-driven audit logging.",
      "Implemented granular RBAC across 3 role tiers plus a module-level permission matrix enforced via FastAPI dependency injection.",
      "Operationalized background jobs with APScheduler for budget-threshold alerts and key-expiry warnings via Brevo SMTP.",
    ],
    tech: [
      "Python",
      "FastAPI",
      "Pinecone",
      "OpenAI",
      "Anthropic",
      "LangGraph",
      "Firestore",
      "Redis",
      "React",
      "TypeScript",
    ],
  },
];
