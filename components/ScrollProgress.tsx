"use client";

import { useEffect, useState } from "react";

export default function ScrollProgress() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const scrolled =
        (h.scrollTop || document.body.scrollTop) /
        ((h.scrollHeight || document.body.scrollHeight) - h.clientHeight);
      setPct(Math.max(0, Math.min(1, scrolled)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[60] h-[2px] bg-transparent pointer-events-none"
    >
      <div
        className="h-full bg-gradient-to-r from-emerald-400 via-sky-400 to-violet-400 shadow-[0_0_12px_rgba(52,211,153,0.7)]"
        style={{ width: `${pct * 100}%`, transition: "width 120ms ease-out" }}
      />
    </div>
  );
}
