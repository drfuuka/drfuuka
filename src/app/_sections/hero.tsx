"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { cn } from "@/lib/cn";

function Corners() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-10">
      {(
        [
          "left-gutter top-28",
          "right-gutter top-28",
          "left-gutter bottom-10",
          "right-gutter bottom-10",
        ] as const
      ).map((pos, i) => (
        <span
          key={i}
          className={`absolute h-3 w-3 border-brass/40 ${pos} ${
            i === 0
              ? "border-l border-t"
              : i === 1
                ? "border-r border-t"
                : i === 2
                  ? "border-b border-l"
                  : "border-b border-r"
          }`}
        />
      ))}
    </div>
  );
}

function useLocalTime() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () =>
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: profile.timezone,
        }).format(new Date())
      );

    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  return time;
}

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const time = useLocalTime();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "18%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, reduced ? 1 : 0]);

  const years = new Date().getFullYear() - profile.since;

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pb-10 pt-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.55]"
        style={{
          backgroundImage:
            "radial-gradient(58rem 38rem at 76% 6%, rgba(212,168,87,0.13), transparent 64%), radial-gradient(42rem 30rem at 8% 88%, rgba(212,168,87,0.05), transparent 66%)",
        }}
      />

      <Corners />

      <span
        aria-hidden
        className="ghost-index pointer-events-none absolute -right-[2vw] top-[16vh] z-0 select-none font-display text-[38vw] leading-none md:top-[12vh] md:text-[26vw]"
      >
        {String(profile.since).slice(-2)}
      </span>

      <motion.div style={{ y, opacity }} className="shell relative">
        <motion.div
          className="flex items-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease }}
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brass opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brass" />
          </span>
          <span className="eyebrow text-bone-dim">{profile.availability}</span>
        </motion.div>

        <h1 className="mt-10 font-display text-display-xl">
          {["Michael", "Al Furqon", "Akram"].map((line, i) => (
            <span key={line} className="block overflow-hidden">
              <motion.span
                className={cn("block", i === 2 && "italic brass-text")}
                initial={{ y: "108%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: reduced ? 0 : 1.15,
                  delay: reduced ? 0 : 0.2 + i * 0.09,
                  ease,
                }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          aria-hidden
          className="relative mt-8 overflow-hidden border-y border-hairline py-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.75, ease }}
        >
          <div className="flex w-max animate-marquee items-center gap-8">
            {[...profile.keywords, ...profile.keywords].map((k, i) => (
              <span key={`${k}-${i}`} className="flex items-center gap-8">
                <span className="whitespace-nowrap font-mono text-eyebrow uppercase text-bone-faint">
                  {k}
                </span>
                <span className="h-1 w-1 rounded-full bg-brass/50" />
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="mt-12 grid gap-10 border-t border-hairline pt-8 md:grid-cols-12"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease }}
        >
          <div className="md:col-span-5">
            <p className="eyebrow">Discipline</p>
            <p className="mt-3 font-display text-2xl leading-tight">
              {profile.role}
              <span className="text-bone-downplayed"> / </span>
              {profile.discipline}
            </p>
          </div>

          <div className="md:col-span-5 md:col-start-7">
            <p className="eyebrow">Statement</p>
            <p className="mt-3 max-w-prose text-pretty text-[0.9375rem] leading-relaxed text-bone-dim">
              {profile.statement}
            </p>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        className="shell relative mt-16"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.9, ease }}
      >
        <div className="rule" />
        <div className="grid grid-cols-2 gap-y-6 pt-6 md:grid-cols-4">
          {[
            { k: "Experience", v: `${years}+ years` },
            { k: "Based in", v: profile.location.split(",")[0] },
            { k: "Local time", v: time ?? "—", live: true },
            { k: "Focus", v: "Web & Mobile" },
          ].map((item) => (
            <div key={item.k} className="flex flex-col gap-2">
              <span className="eyebrow">{item.k}</span>
              <span className="flex items-center gap-2 font-mono text-sm text-bone">
                {item.live ? (
                  <span className="h-1 w-1 animate-pulse rounded-full bg-brass" />
                ) : null}
                {item.v}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-14 flex items-center gap-3">
          <span className="font-mono text-eyebrow uppercase text-bone-faint">
            Scroll
          </span>
          <motion.span
            aria-hidden
            className="block h-px w-10 origin-left bg-bone-downplayed"
            animate={{ scaleX: reduced ? 1 : [0.3, 1, 0.3] }}
            transition={{
              duration: reduced ? 0 : 2.4,
              repeat: reduced ? 0 : Infinity,
              ease: "easeInOut",
            }}
          />
        </div>
      </motion.div>
    </section>
  );
}
