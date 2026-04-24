"use client";

import { useEffect, useState } from "react";
import Magnetic from "./Magnetic";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((n) => document.getElementById(n.id)).filter(
      Boolean
    ) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        scrolled ? "pt-3" : "pt-5"
      }`}
    >
      <div className="container-wide">
        <div
          className={`flex h-14 items-center justify-between rounded-full border px-3 md:px-5 transition-all duration-500 ${
            scrolled
              ? "border-zinc-800/80 bg-zinc-950/70 backdrop-blur-xl shadow-[0_10px_40px_-20px_rgba(0,0,0,0.8)]"
              : "border-transparent bg-transparent"
          }`}
        >
          <a href="#top" className="group flex items-center gap-2.5 pl-1">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950/80 text-[11px] font-mono text-emerald-400 transition-all group-hover:border-emerald-400/40 group-hover:shadow-[0_0_20px_rgba(52,211,153,0.35)]">
              AS
            </span>
            <span className="hidden sm:inline text-sm font-medium tracking-tight text-zinc-200">
              Akshay Shiyani
            </span>
          </a>

          <nav className="hidden md:flex items-center">
            <div className="flex items-center gap-0.5 rounded-full border border-zinc-800/80 bg-zinc-900/40 p-1 backdrop-blur">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-mono transition-colors ${
                    active === item.id
                      ? "text-emerald-300"
                      : "text-zinc-500 hover:text-zinc-200"
                  }`}
                >
                  {active === item.id && (
                    <span className="absolute inset-0 rounded-full bg-emerald-400/10 border border-emerald-400/20" />
                  )}
                  <span className="relative">{item.label}</span>
                </a>
              ))}
            </div>
          </nav>

          <Magnetic strength={0.2}>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-xs font-mono text-emerald-300 transition-all hover:border-emerald-400/60 hover:bg-emerald-400/20 hover:shadow-[0_0_30px_rgba(52,211,153,0.3)]"
            >
              <span className="dot-led" />
              <span className="hidden sm:inline">Available for work</span>
              <span className="sm:hidden">Hire me</span>
            </a>
          </Magnetic>
        </div>
      </div>
    </header>
  );
}
