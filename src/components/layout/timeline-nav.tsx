"use client";

import { useEffect, useRef, useState } from "react";
import { costumes, drawFigure, fitCanvas, mix, poses } from "@/components/stickman/rig";
import { sections, type SectionId } from "@/data/sections";

const CANVAS = 84;
const FOOT = 78;

/**
 * The page's timeline: one clip per section, with a stickman for a playhead.
 * He runs when you scroll, turns around when you scroll back, and waits when
 * you stop to read.
 */
export function TimelineNav() {
  const trackRef = useRef<HTMLDivElement>(null);
  const runnerRef = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState<SectionId>("top");

  useEffect(() => {
    const track = trackRef.current;
    const runner = runnerRef.current;
    if (!track || !runner) return;

    const ctx = fitCanvas(runner, CANVAS, CANVAS);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let tops: number[] = [];
    let end = 1;
    let trackWidth = track.clientWidth;
    let frame = 0;
    let last = performance.now();
    let clock = 0;
    let phase = 0;
    let shown = -1;
    let effort = 0;
    let facing = 1;
    let current: SectionId = "top";

    const measure = () => {
      tops = sections.map(({ id }) => {
        const el = document.getElementById(id);
        return el ? el.getBoundingClientRect().top + window.scrollY : 0;
      });
      end = document.documentElement.scrollHeight - window.innerHeight;
      trackWidth = track.clientWidth;
    };

    // Every clip is equally wide, so progress is mapped section by section.
    const playhead = () => {
      const y = window.scrollY;
      let index = 0;
      for (let i = 0; i < tops.length; i++) {
        if (tops[i] <= y + window.innerHeight * 0.45) index = i;
      }
      const from = index === 0 ? 0 : tops[index] - window.innerHeight * 0.45;
      const to = index === tops.length - 1 ? end : tops[index + 1] - window.innerHeight * 0.45;
      const within = Math.min(1, Math.max(0, (y - from) / Math.max(1, to - from)));
      if (sections[index].id !== current) {
        current = sections[index].id;
        setActive(current);
      }
      return (index + within) / sections.length;
    };

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      clock += dt;

      const target = playhead() * (trackWidth - 56) + 28;
      if (shown < 0 || still) shown = target;
      const before = shown;
      shown += (target - shown) * Math.min(1, dt * 9);
      const speed = Math.abs(shown - before) / Math.max(dt, 0.001);

      if (speed > 4) facing = shown >= before ? 1 : -1;
      const wantedEffort = speed > 4 ? Math.min(1, 0.45 + speed / 260) : 0;
      effort += (wantedEffort - effort) * Math.min(1, dt * 12);
      phase += dt * (7 + effort * 9);

      if (ctx) {
        ctx.clearRect(0, 0, CANVAS, CANVAS);
        const pose = mix(poses.idle(clock), poses.run(phase), effort);
        drawFigure(ctx, {
          x: CANVAS / 2,
          y: FOOT,
          scale: 0.66,
          pose,
          costume: costumes.mike,
          flip: facing < 0,
          rim: "#FFFFFF",
        });
      }
      runner.style.transform = `translate3d(${(shown - CANVAS / 2).toFixed(1)}px, 0, 0)`;
      if (!document.hidden) frame = requestAnimationFrame(loop);
    };

    const onVisibility = () => {
      cancelAnimationFrame(frame);
      last = performance.now();
      if (!document.hidden) frame = requestAnimationFrame(loop);
    };

    measure();
    const resizer = new ResizeObserver(measure);
    resizer.observe(document.body);
    document.addEventListener("visibilitychange", onVisibility);
    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      resizer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <nav aria-label="Sections" className="fixed inset-x-0 bottom-0 z-40 bg-ink text-ink">
      <canvas
        ref={runnerRef}
        aria-hidden
        className="pointer-events-none absolute bottom-full left-0 -mb-1.5 h-[84px] w-[84px]"
      />
      <div ref={trackRef} className="flex h-bar gap-0.5 p-0.5">
        {sections.map(({ id, label, short, color, text }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={active === id ? "true" : undefined}
            aria-label={label}
            style={active === id ? { backgroundColor: color, color: text } : undefined}
            className="relative flex min-w-0 flex-1 items-center justify-center overflow-hidden rounded-[3px] bg-ink-soft text-[0.8125rem] font-bold text-haze transition-colors duration-200 hover:text-paper focus-visible:z-10 focus-visible:text-paper focus-visible:outline-offset-[-3px] md:justify-start md:px-3 md:text-[0.875rem]"
          >
            <span
              aria-hidden
              className="absolute inset-x-0 top-0 h-[3px] md:inset-x-3"
              style={{ backgroundColor: color }}
            />
            <span className="[font-stretch:70%] md:hidden">{short ?? label}</span>
            <span className="hidden truncate md:block">{label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
