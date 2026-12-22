"use client";

import { useEffect, useRef } from "react";
import { costumes, drawFigure, fitCanvas, mix, poses, type CostumeName, type Pose, type Prop } from "./rig";

const line: { costume: CostumeName; prop?: Prop; greeting: (t: number) => Pose }[] = [
  { costume: "farmer", prop: "brush", greeting: poses.idle },
  { costume: "gent", greeting: poses.idle },
  { costume: "mike", greeting: poses.wave },
  { costume: "coder", greeting: poses.idle },
  { costume: "director", prop: "megaphone", greeting: poses.shout },
];

const DOWN = 0.55;
const HOLD = 2.9;
const RIPPLE = 0.16;

const ease = (u: number) => {
  const x = Math.min(1, Math.max(0, u));
  return x * x * (3 - 2 * x);
};

/** The whole crew. Each new `bow` makes them sungkem, one after another. */
export function Crew({ bow }: { bow: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const requested = useRef(0);

  useEffect(() => {
    requested.current = bow;
  }, [bow]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ctx: CanvasRenderingContext2D | null = null;
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = false;
    let last = 0;
    let clock = 0;
    let seen = 0;
    let bowedAt = -100;

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      ctx = fitCanvas(canvas, width, height);
      if (still) draw();
    };

    const draw = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      // Bowing takes more floor than standing, so the line is spaced for it.
      const cast = width < 620 ? line.slice(1, 4) : line;
      const scale = Math.min((height - 12) / 112, width / (cast.length * 76));
      const gap = (width - 70 * scale) / cast.length;

      cast.forEach((member, i) => {
        if (!ctx) return;
        const order = Math.abs(i - (cast.length - 1) / 2);
        const t = clock - bowedAt - order * RIPPLE;
        const standing = member.greeting(clock + i * 1.7);
        let pose = standing;
        let kneeling = 0;
        if (t > 0 && t < HOLD + DOWN * 4) {
          kneeling = ease(t / DOWN) - ease((t - HOLD - DOWN * 2) / DOWN);
          const bowing = ease((t - DOWN) / DOWN) - ease((t - HOLD - DOWN) / DOWN);
          pose = mix(mix(standing, poses.kneel(), kneeling), poses.sungkem(clock), bowing);
        }
        const busy = t > 0 && t < HOLD + DOWN * 4;
        drawFigure(ctx, {
          // They step back as they kneel, to leave floor for the bow.
          x: gap * (i + 0.5) + (34 - 26 * kneeling) * scale,
          y: height - 6,
          scale,
          pose,
          costume: costumes[member.costume],
          prop: busy ? undefined : member.prop,
        });
      });
    };

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      clock += dt;
      if (requested.current !== seen) {
        seen = requested.current;
        bowedAt = clock;
      }
      draw();
      if (visible) frame = requestAnimationFrame(loop);
    };

    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible && !still) {
        last = performance.now();
        frame = requestAnimationFrame(loop);
      }
    });
    const resizer = new ResizeObserver(resize);
    resize();
    watcher.observe(canvas);
    resizer.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      watcher.disconnect();
      resizer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="The stickman crew, lined up to say thank you"
      className="block h-[clamp(11rem,26vw,24rem)] w-full"
    />
  );
}
