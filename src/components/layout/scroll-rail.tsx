"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

const marks = [
  { id: "top", label: "Intro" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Path" },
  { id: "practice", label: "Practice" },
  { id: "contact", label: "Contact" },
];

export function ScrollRail() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const [active, setActive] = useState("top");
  const [mounted, setMounted] = useState(false);
  const [hasSections, setHasSections] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const els = marks
      .map((m) => document.getElementById(m.id))
      .filter(Boolean) as HTMLElement[];

    setHasSections(els.length > 0);

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  if (!mounted || !hasSections) return null;

  return (
    <div
      aria-hidden
      style={{ viewTransitionName: "scroll-rail" }}
      className="pointer-events-none fixed right-[clamp(0.75rem,2vw,1.75rem)] top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-4 lg:flex"
    >
      <div className="relative mb-2 h-24 w-px overflow-hidden bg-hairline">
        <motion.div
          className="absolute inset-x-0 top-0 h-full origin-top bg-brass"
          style={{ scaleY }}
        />
      </div>
      {marks.map((m) => {
        const on = active === m.id;
        return (
          <a
            key={m.id}
            href={`/#${m.id}`}
            className="pointer-events-auto group flex items-center gap-2.5"
          >
            <span
              className={`font-mono text-[9px] uppercase tracking-[0.18em] transition-all duration-500 ${
                on
                  ? "text-brass opacity-100"
                  : "text-bone-faint opacity-0 group-hover:opacity-100"
              }`}
            >
              {m.label}
            </span>
            <span
              className={`h-px transition-all duration-500 ${
                on ? "w-6 bg-brass" : "w-3 bg-bone-downplayed group-hover:w-5"
              }`}
            />
          </a>
        );
      })}
    </div>
  );
}
