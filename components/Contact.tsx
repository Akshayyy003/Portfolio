import { profile } from "@/lib/data";
import Reveal from "./Reveal";
import Magnetic from "./Magnetic";
import TechMarquee from "./TechMarquee";

const LINKS = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    hint: "fastest reply",
    icon: (
      <path
        d="M4 6.5h16v11H4zM4 7l8 6 8-6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    ),
  },
  {
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s/g, "")}`,
    hint: "IST business hours",
    icon: (
      <path
        d="M5 4h3l2 5-2.5 1.5a11 11 0 005 5L14 13l5 2v3a2 2 0 01-2 2A14 14 0 013 6a2 2 0 012-2z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    ),
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/akshayshiyani",
    href: profile.linkedin,
    hint: "network & updates",
    icon: (
      <path
        d="M4 4h4v16H4zM6 2.2a1.8 1.8 0 100 3.6 1.8 1.8 0 000-3.6zM10 8h3.8v2.2h.1c.5-1 1.8-2.2 3.8-2.2 4 0 4.8 2.6 4.8 6v6H19v-5.5c0-1.3 0-3-1.9-3s-2.2 1.5-2.2 3V20H11V8z"
        fill="currentColor"
      />
    ),
  },
  {
    label: "GitHub",
    value: "github.com/akshays7804",
    href: profile.github,
    hint: "code & projects",
    icon: (
      <path
        d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 007.87 10.92c.58.1.78-.25.78-.55v-2.1c-3.2.7-3.87-1.35-3.87-1.35-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.27.73-1.56-2.55-.3-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.08-.12-.3-.51-1.47.11-3.06 0 0 .97-.31 3.18 1.17.92-.26 1.9-.39 2.88-.4.98.01 1.96.14 2.88.4 2.21-1.48 3.18-1.17 3.18-1.17.62 1.59.23 2.76.11 3.06.73.8 1.18 1.82 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.15v3.18c0 .31.2.66.8.55A11.5 11.5 0 0023.5 12C23.5 5.65 18.35.5 12 .5z"
        fill="currentColor"
      />
    ),
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 md:py-40 overflow-hidden">
      {/* huge background text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center justify-center"
      >
        <span className="text-[22vw] font-bold tracking-tightest text-zinc-100/[0.025] leading-none select-none whitespace-nowrap">
          LET'S BUILD.
        </span>
      </div>

      <div className="container-wide relative">
        <Reveal>
          <div className="section-label">06 / Contact</div>
        </Reveal>

        <div className="mt-10 grid grid-cols-12 gap-6 lg:gap-12 items-start">
          <Reveal className="col-span-12 lg:col-span-7">
            <h2 className="text-display-lg font-semibold tracking-tightest leading-[1.02]">
              Let's build something
              <br />
              <span className="grad-text">worth shipping.</span>
            </h2>
            <p className="mt-7 text-lg leading-[1.6] text-zinc-400 max-w-xl">
              Open to{" "}
              <span className="text-zinc-200">AI/ML Engineer</span>,{" "}
              <span className="text-zinc-200">LLMOps</span>, and{" "}
              <span className="text-zinc-200">applied-AI</span> roles. Also
              happy to talk RAG pipelines, agent architectures, or LLM cost
              observability.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic strength={0.25}>
                <a
                  href={`mailto:${profile.email}`}
                  className="btn-primary group text-base px-6 py-3"
                >
                  <span className="dot-led !bg-zinc-950 before:!bg-zinc-950 after:!bg-zinc-950" />
                  Email me
                  <svg
                    className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5"
                    viewBox="0 0 16 16"
                    fill="none"
                  >
                    <path
                      d="M5 11L11 5M11 5H6M11 5V10"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </Magnetic>
              <a
                href={`mailto:${profile.email}?subject=Opportunity`}
                className="text-sm font-mono text-zinc-400 border-b border-dashed border-zinc-700 hover:text-emerald-300 hover:border-emerald-400/60 transition-colors"
              >
                {profile.email}
              </a>
            </div>

            <div className="mt-12 flex items-center gap-6 text-[12px] font-mono text-zinc-500">
              <div className="flex items-center gap-2">
                <span className="dot-led" />
                Available
              </div>
              <span className="text-zinc-700">·</span>
              <div>Avg. reply &lt; 24h</div>
              <span className="text-zinc-700">·</span>
              <div>{profile.location}</div>
            </div>
          </Reveal>

          <div className="col-span-12 lg:col-span-5 space-y-3">
            {LINKS.map((l, i) => (
              <Reveal key={l.label} delay={i * 70}>
                <a
                  href={l.href}
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="card glow-border group flex items-center justify-between gap-4 p-5 transition-all hover:-translate-y-0.5"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="flex h-11 w-11 flex-none items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950 text-zinc-300 transition-all group-hover:text-emerald-400 group-hover:border-emerald-400/40 group-hover:shadow-[0_0_20px_rgba(52,211,153,0.3)]">
                      <svg className="h-4.5 w-4.5" viewBox="0 0 24 24">
                        {l.icon}
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-zinc-500">
                        {l.label}
                        <span className="text-zinc-700">·</span>
                        <span className="text-emerald-400/70">{l.hint}</span>
                      </div>
                      <div className="mt-1 truncate text-sm text-zinc-200">
                        {l.value}
                      </div>
                    </div>
                  </div>
                  <svg
                    className="h-4 w-4 flex-none text-zinc-600 transition-all group-hover:text-emerald-400 group-hover:translate-x-1 group-hover:-translate-y-0.5"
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
                </a>
              </Reveal>
            ))}
          </div>
        </div>

        {/* tech marquee bottom */}
        <div className="mt-20 border-y border-zinc-900/80 bg-zinc-950/40 backdrop-blur-sm -mx-6 md:-mx-10 lg:-mx-20">
          <TechMarquee reverse />
        </div>
      </div>
    </section>
  );
}
