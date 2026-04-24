import { profile } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-zinc-900/80 py-10 mt-8">
      <div className="container-wide flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-xs font-mono text-zinc-600">
          <span className="dot-led" />
          <span>
            © {year} {profile.name} · crafted with Next.js, Tailwind, and a lot
            of LLM traces
          </span>
        </div>
        <div className="flex items-center gap-5 text-xs font-mono text-zinc-500">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="link-underline"
          >
            GitHub ↗
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="link-underline"
          >
            LinkedIn ↗
          </a>
          <a href={`mailto:${profile.email}`} className="link-underline">
            Email ↗
          </a>
        </div>
      </div>
    </footer>
  );
}
