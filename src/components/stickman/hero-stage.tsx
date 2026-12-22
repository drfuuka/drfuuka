"use client";

import { useEffect, useRef } from "react";
import { costumes, drawFigure, fitCanvas, mix, poses, type Pose } from "./rig";

const WORD = "MICHAEL".split("");

/**
 * Where a stickman can stand on each letter, as a fraction of its width.
 * The L is taken: somebody is working up there.
 */
const FOOTHOLDS: Record<number, number[]> = {
  0: [0.2, 0.8],
  1: [0.5],
  2: [0.5],
  3: [0.18, 0.82],
  4: [0.5],
  5: [0.35, 0.72],
};
const SEAT = 6;

type Letter = { left: number; width: number; bounce: number; speed: number };
type Hold = { letter: number; at: number };

const HOLDS: Hold[] = Object.entries(FOOTHOLDS).flatMap(([letter, spots]) =>
  spots.map((at) => ({ letter: Number(letter), at }))
);

const CROUCH = 0.13;
const LAND = 0.22;

export function HeroStage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const slime = new Image();
    slime.src = "/media/monsters/01.webp";

    let ctx: CanvasRenderingContext2D | null = null;
    let width = 0;
    let height = 0;
    let ground = 0;
    let cap = 0;
    let scale = 1;
    let stretch = 1;
    let copyBottom = 0;
    let usable = HOLDS.map((_, i) => i);
    let frame = 0;
    let visible = true;
    let last = performance.now();
    let clock = 0;

    const letters: Letter[] = WORD.map(() => ({ left: 0, width: 0, bounce: 0, speed: 0 }));

    const hero = {
      from: 0,
      to: 0,
      phase: "fall" as "fall" | "stand" | "crouch" | "air" | "land",
      time: 0,
      airtime: 0.5,
      facing: 1,
    };
    let wanted: number | null = null;
    let lastPointer = -10;
    let nextWander = 3;
    let pointer: [number, number] | null = null;

    const measure = () => {
      const box = root.getBoundingClientRect();
      width = box.width;
      height = box.height;
      ctx = fitCanvas(canvas, width, height);

      const first = letterRefs.current[0];
      if (!first || !ctx) return;
      const size = parseFloat(getComputedStyle(first).fontSize);
      cap = size * 0.686;

      letterRefs.current.forEach((el, i) => {
        if (!el) return;
        el.style.transform = "none";
        const rect = el.getBoundingClientRect();
        letters[i].left = rect.left - box.left;
        letters[i].width = rect.width;
        // Line height is 1 em; the baseline of Archivo sits at 0.834 of it.
        ground = rect.top - box.top + rect.height / 2 + cap / 2;
      });
      const copy = root.parentElement?.querySelector("[data-hero-copy]");
      copyBottom = copy ? copy.getBoundingClientRect().bottom - box.top : 0;

      // On a tall, narrow screen the word grows upwards to fill its stage.
      stretch = Math.min(1.9, Math.max(1, (height * 0.17) / cap));
      cap *= stretch;
      scale = Math.min(2.3, Math.max(0.74, cap / 128));
      letters.forEach((_, i) => shapeLetter(i));

      // He never lands where he would stand in front of the copy or a button.
      const obstacles = Array.from(copy?.querySelectorAll("p, a") ?? [], (el) => el.getBoundingClientRect());
      const free = HOLDS.map((_, i) => i).filter((i) => {
        const [x, y] = spot(i);
        return obstacles.every(
          (rect) =>
            rect.right - box.left < x - 30 * scale ||
            rect.left - box.left > x + 30 * scale ||
            rect.bottom - box.top < y - 92 * scale
        );
      });
      usable = free.length ? free : HOLDS.map((_, i) => i);
      if (still || (hero.phase === "fall" && hero.time < 0.75)) hero.from = hero.to = usable[0];
    };

    const shapeLetter = (i: number) => {
      const el = letterRefs.current[i];
      const { bounce } = letters[i];
      if (el) {
        el.style.transform = `scale(${(1 - bounce * 0.55).toFixed(4)}, ${((1 + bounce) * stretch).toFixed(4)})`;
      }
    };

    const topOf = (letter: number) => ground - cap * (1 + letters[letter].bounce);
    const spot = (index: number): [number, number] => {
      const hold = HOLDS[index];
      const letter = letters[hold.letter];
      return [letter.left + letter.width * hold.at, topOf(hold.letter)];
    };

    const nearestHold = (x: number) => {
      let best = usable[0];
      let distance = Infinity;
      usable.forEach((i) => {
        const d = Math.abs(spot(i)[0] - x);
        if (d < distance) {
          distance = d;
          best = i;
        }
      });
      return best;
    };

    const leapTo = (index: number) => {
      hero.to = index;
      hero.phase = "crouch";
      hero.time = 0;
      const gap = Math.abs(spot(index)[0] - spot(hero.from)[0]);
      hero.airtime = 0.42 + Math.min(0.3, gap / Math.max(1, width) * 0.7);
      if (index !== hero.from) hero.facing = spot(index)[0] > spot(hero.from)[0] ? 1 : -1;
    };

    const step = (dt: number) => {
      hero.time += dt;

      letters.forEach((letter, i) => {
        const standing =
          (hero.phase === "stand" || hero.phase === "crouch" || hero.phase === "land") &&
          HOLDS[hero.from].letter === i;
        const rest = (standing ? -0.025 : 0) + (i === SEAT ? -0.015 : 0);
        letter.speed += (rest - letter.bounce) * 260 * dt - letter.speed * 9 * dt;
        letter.bounce += letter.speed * dt;
        shapeLetter(i);
      });

      switch (hero.phase) {
        case "fall":
          if (hero.time > 1.25) {
            hero.phase = "land";
            hero.time = 0;
            letters[HOLDS[hero.from].letter].speed = -3.4;
          }
          break;
        case "stand":
          if (wanted !== null && wanted !== hero.from) leapTo(wanted);
          else if (clock - lastPointer > 4 && clock > nextWander) {
            nextWander = clock + 2 + Math.random() * 2.5;
            leapTo(usable[Math.floor(Math.random() * usable.length)]);
          }
          break;
        case "crouch":
          if (hero.time > CROUCH) {
            hero.phase = "air";
            hero.time = 0;
            letters[HOLDS[hero.from].letter].speed += 1.1;
          }
          break;
        case "air":
          if (hero.time > hero.airtime) {
            hero.from = hero.to;
            hero.phase = "land";
            hero.time = 0;
            letters[HOLDS[hero.from].letter].speed = -2.6;
          }
          break;
        case "land":
          if (hero.time > LAND) {
            hero.phase = "stand";
            hero.time = 0;
          }
          break;
      }
    };

    const drawHero = () => {
      if (!ctx) return;
      const [x0, y0] = spot(hero.from);
      let x = x0;
      let y = y0;
      let pose: Pose = poses.idle(clock);

      if (hero.phase === "fall") {
        const u = Math.min(1, Math.max(0, (hero.time - 0.75) / 0.5));
        y = y0 - (1 - u * u) * (y0 + 220 * scale);
        pose = poses.leap();
      } else if (hero.phase === "crouch") {
        pose = mix(pose, poses.crouch(), hero.time / CROUCH);
      } else if (hero.phase === "air") {
        const u = hero.time / hero.airtime;
        const [x1, y1] = spot(hero.to);
        const rise = cap * 0.42 + Math.abs(x1 - x0) * 0.16;
        x = x0 + (x1 - x0) * u;
        y = y0 + (y1 - y0) * u - rise * 4 * u * (1 - u);
        pose = mix(poses.leap(), poses.crouch(), u < 0.6 ? 0 : (u - 0.6) * 1.2);
        pose.lean = 0.22;
      } else if (hero.phase === "land") {
        pose = mix(poses.crouch(), pose, hero.time / LAND);
      } else if (clock - lastPointer > 1.6 && Math.sin(clock * 0.55) > 0.72) {
        pose = poses.wave(clock);
      }

      if (pointer && hero.phase === "stand") {
        const headY = y - 74 * scale;
        const dx = pointer[0] - x;
        if (Math.abs(dx) > 30) hero.facing = dx > 0 ? 1 : -1;
        pose.lookX = Math.min(1, Math.abs(dx) / (150 * scale));
        pose.lookY = Math.max(-1, Math.min(1, (pointer[1] - headY) / (170 * scale)));
      }

      drawFigure(ctx, { x, y, scale, pose, costume: costumes.mike, flip: hero.facing < 0 });
    };

    const drawCrew = () => {
      if (!ctx) return;
      const seat = letters[SEAT];

      // The coder works on the stem of the L, legs over the edge.
      drawFigure(ctx, {
        x: seat.left + seat.width * 0.34,
        y: topOf(SEAT),
        scale: scale * 0.92,
        pose: poses.sitTyping(clock),
        costume: costumes.coder,
        prop: "laptop",
      });

      // The gentleman from the umbrella film never quite comes down.
      const drift = Math.sin(clock * 0.23);
      const wide = width > 900;
      const floatScale = scale * (wide ? 0.9 : 0.82);
      const floatY = topOf(4) - cap * (wide ? 0.4 : 0.9) + Math.sin(clock * 0.9) * 10 * scale;
      // On a small phone there may be no sky left between the copy and the word.
      if (wide || floatY - 150 * floatScale > copyBottom) {
        drawFigure(ctx, {
          x: width * (wide ? 0.72 : 0.62) + drift * width * 0.09,
          y: floatY,
          scale: floatScale,
          pose: poses.hang(clock),
          costume: costumes.gent,
          prop: "umbrella",
          flip: Math.cos(clock * 0.23) < 0,
        });
      }

      // Tier one of the monster game, on patrol.
      if (slime.complete && slime.naturalWidth) {
        const size = 62 * scale;
        const lap = (clock * 0.035) % 2;
        const across = lap < 1 ? lap : 2 - lap;
        const hop = Math.abs(Math.sin(clock * 3.6));
        const squash = 1 - 0.2 * Math.max(0, 1 - hop * 3.2);
        ctx.save();
        ctx.translate(width * (0.06 + across * 0.88), ground + 13 * scale - hop * 17 * scale);
        ctx.scale(2 - squash, squash);
        ctx.drawImage(slime, -size / 2, -size * 0.86, size, size);
        ctx.restore();
      }
    };

    const draw = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      drawCrew();
      drawHero();
    };

    const loop = (now: number) => {
      frame = 0;
      const dt = Math.min(0.034, (now - last) / 1000);
      last = now;
      clock += dt;
      step(dt);
      draw();
      if (visible) frame = requestAnimationFrame(loop);
    };

    const start = () => {
      if (still || frame || !visible) return;
      last = performance.now();
      frame = requestAnimationFrame(loop);
    };

    const onPointer = (event: PointerEvent) => {
      const box = root.getBoundingClientRect();
      const x = event.clientX - box.left;
      const y = event.clientY - box.top;
      if (y > box.height) return;
      pointer = [x, y];
      if (event.type === "pointermove" && event.pointerType !== "mouse") return;
      lastPointer = clock;
      wanted = nearestHold(x);
      // Clicking where he already stands makes him jump for it.
      if (event.type === "pointerdown" && wanted === hero.from && hero.phase === "stand") {
        leapTo(wanted);
      }
    };

    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && !document.hidden;
      start();
    });
    const onVisibility = () => {
      visible = !document.hidden && root.getBoundingClientRect().bottom > 0;
      start();
    };
    const resizer = new ResizeObserver(() => {
      measure();
      if (still) draw();
    });

    if (still) hero.phase = "stand";
    measure();
    slime.onload = () => still && draw();
    document.fonts.ready.then(() => {
      measure();
      if (still) draw();
    });
    watcher.observe(root);
    resizer.observe(root);
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerdown", onPointer, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    start();

    return () => {
      cancelAnimationFrame(frame);
      watcher.disconnect();
      resizer.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div ref={rootRef} className="pointer-events-none absolute inset-0">
      <div
        aria-hidden
        className="head shell absolute inset-x-0 bottom-[clamp(1.25rem,4svh,3rem)] flex select-none justify-between leading-none"
        style={{ fontSize: "min(26.3vw, 74svh, 27.5rem)" }}
      >
        {WORD.map((char, i) => (
          <span
            key={i}
            ref={(el) => {
              letterRefs.current[i] = el;
            }}
            className="block will-change-transform"
            style={{ height: "0.74em", lineHeight: "0.74em", transformOrigin: "50% 96%" }}
          >
            <span className="letter-land" style={{ animationDelay: `${i * 70}ms` }}>
              {char}
            </span>
          </span>
        ))}
      </div>
      <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full" />
    </div>
  );
}
