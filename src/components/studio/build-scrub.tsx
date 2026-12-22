"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useNear } from "@/lib/use-near";

const stages = [
  { image: "draft", title: "It starts as blocks.", body: "The camera and the timing are already right, so changing your mind is still cheap." },
  { image: "city", title: "Then the city goes up.", body: "Bricks, shop signs, wet cobblestones, all the way to the end of the street." },
  { image: "people", title: "The cast moves in.", body: "Costumes, faces and gestures, matched to every word the narrator says." },
  { image: "rain", title: "Last, the rain.", body: "Light, sound, music and captions. The film is ready to upload." },
];

/** Scrolling builds one real scene, layer by layer, the way the studio does. */
export function BuildScrub() {
  const rootRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [stage, setStage] = useState(0);
  const near = useNear(rootRef);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let queued = 0;

    const update = () => {
      queued = 0;
      const box = root.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -box.top / (box.height - window.innerHeight)));
      const position = progress * (stages.length - 1) * 1.12;
      layerRefs.current.forEach((layer, i) => {
        if (!layer || i === 0) return;
        // Each layer wipes in over the middle of its own stretch of scroll.
        const u = Math.min(1, Math.max(0, (position - (i - 1) - 0.22) / 0.62));
        layer.style.clipPath = `inset(0 ${((1 - u) * 100).toFixed(2)}% 0 0)`;
      });
      setStage(Math.min(stages.length - 1, Math.floor(position + 0.48)));
    };
    const onScroll = () => {
      if (!queued) queued = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(queued);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={rootRef} className="relative h-[380svh]">
      <div className="sticky top-0 h-svh overflow-hidden bg-[#4b4f5e]">
        {stages.map(({ image }, i) => (
          <div
            key={image}
            ref={(el) => {
              layerRefs.current[i] = el;
            }}
            className="absolute inset-0"
            style={i === 0 ? undefined : { clipPath: "inset(0 100% 0 0)" }}
          >
            {near ? (
              <Image
                src={`/media/studio/${image}.webp`}
                alt=""
                fill
                loading="eager"
                sizes="100vw"
                quality={85}
                className="object-cover object-[33%_50%] md:object-[50%_60%]"
              />
            ) : null}
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/10 to-transparent md:bg-gradient-to-l md:from-night/80 md:via-night/20" />
        <div className="shell absolute inset-x-0 bottom-0 pb-32 md:pb-28">
          <div className="grid md:ml-auto md:max-w-[29rem]">
            {stages.map(({ title, body }, i) => (
              <div
                key={title}
                data-on={stage === i}
                className="col-start-1 row-start-1 self-end opacity-0 transition-opacity duration-300 data-[on=true]:opacity-100"
              >
                <h3 className="head text-head-lg">{title}</h3>
                <p className="mt-4 max-w-[28rem] text-lead">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
