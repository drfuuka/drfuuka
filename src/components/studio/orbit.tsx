"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const FRAMES = 25;
const WIDTH = 1200;
const HEIGHT = 675;

const lights = [
  { id: "dusk", label: "Dusk" },
  { id: "morning", label: "Morning" },
  { id: "storm", label: "Storm" },
  { id: "night", label: "Night" },
] as const;

type Light = (typeof lights)[number]["id"];

const source = (light: Light, frame: number) =>
  `/media/orbit/${light}/${String(frame).padStart(2, "0")}.webp`;

/** One scene of the umbrella film, rendered from 25 angles in four lights. */
export function Orbit() {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sets = useRef<Partial<Record<Light, HTMLImageElement[]>>>({});
  const drag = useRef<{ x: number; angle: number } | null>(null);
  const touched = useRef(false);
  const [light, setLight] = useState<Light>("dusk");
  const [angle, setAngle] = useState(8);
  const [near, setNear] = useState(false);
  const [ready, setReady] = useState(0);

  // Fetch a light's frames only once the scene is close to the screen.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const watcher = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), {
      rootMargin: "60% 0px",
    });
    watcher.observe(root);
    return () => watcher.disconnect();
  }, []);

  useEffect(() => {
    if (!near || sets.current[light]) return;
    sets.current[light] = Array.from({ length: FRAMES }, (_, i) => {
      const image = new Image();
      image.onload = () => setReady((n) => n + 1);
      image.src = source(light, i);
      return image;
    });
  }, [near, light]);

  useEffect(() => {
    const ctx = canvasRef.current?.getContext("2d");
    const frames = sets.current[light];
    if (!ctx || !frames) return;
    const wanted = Math.round(angle);
    // Until the exact frame is in, show the closest one that is.
    const best = frames
      .map((image, i) => ({ image, gap: Math.abs(i - wanted) }))
      .filter(({ image }) => image.complete && image.naturalWidth)
      .sort((a, b) => a.gap - b.gap)[0];
    if (best) ctx.drawImage(best.image, 0, 0, WIDTH, HEIGHT);
  }, [angle, light, ready]);

  // A slow sway until somebody takes the camera.
  useEffect(() => {
    if (!near || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const began = performance.now();
    const sway = (now: number) => {
      if (touched.current) return;
      setAngle(9 + Math.sin((now - began) / 2600) * 8);
      frame = requestAnimationFrame(sway);
    };
    frame = requestAnimationFrame(sway);
    return () => cancelAnimationFrame(frame);
  }, [near]);

  const take = useCallback((next: number) => {
    touched.current = true;
    setAngle(Math.min(FRAMES - 1, Math.max(0, next)));
  }, []);

  return (
    <div ref={rootRef}>
      <div className="relative overflow-hidden rounded-md bg-ink-soft">
        <canvas
          ref={canvasRef}
          width={WIDTH}
          height={HEIGHT}
          role="img"
          aria-label="A gentleman with an umbrella on a wet London street while passers-by point at him"
          className="block aspect-[4/5] w-full cursor-grab touch-pan-y select-none object-cover object-[38%_50%] active:cursor-grabbing sm:aspect-video"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            touched.current = true;
            drag.current = { x: e.clientX, angle };
          }}
          onPointerMove={(e) => {
            if (!drag.current) return;
            const travel = (e.clientX - drag.current.x) / e.currentTarget.clientWidth;
            take(drag.current.angle - travel * FRAMES * 1.2);
          }}
          onPointerUp={() => (drag.current = null)}
          onPointerCancel={() => (drag.current = null)}
        />
      </div>
      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <label className="flex flex-1 items-center gap-4 text-base font-bold sm:max-w-md">
          Camera
          <input
            type="range"
            min={0}
            max={FRAMES - 1}
            step={1}
            value={Math.round(angle)}
            onChange={(e) => take(Number(e.target.value))}
            className="angle flex-1"
          />
        </label>
        <div role="group" aria-label="Light" className="grid grid-cols-4 gap-1.5 sm:flex">
          {lights.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={light === id}
              onClick={() => setLight(id)}
              className="min-h-[2.75rem] rounded-md bg-ink-soft px-3 text-[0.9375rem] font-bold transition-colors hover:bg-slate aria-pressed:bg-sun aria-pressed:text-ink sm:px-5"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
