import { projects } from "@/lib/data";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 md:py-40">
      <div className="container-wide relative">
        <Reveal>
          <div className="section-label">02 / Selected Work</div>
        </Reveal>

        <Reveal>
          <div className="mt-10 grid grid-cols-12 gap-6 items-end">
            <h2 className="col-span-12 lg:col-span-8 text-display-md font-semibold tracking-tight text-zinc-100">
              Three production systems.{" "}
              <span className="text-zinc-500">
                Agentic AI, LLMOps, end-to-end ML.
              </span>
            </h2>
            <div className="col-span-12 lg:col-span-4 text-sm text-zinc-500 max-w-sm">
              Each card expands to a full architecture diagram and a code
              snippet. Built as real products — not assignments.
            </div>
          </div>
        </Reveal>

        <div className="mt-14 space-y-6 md:space-y-8">
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={i * 80}>
              <ProjectCard project={p} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
