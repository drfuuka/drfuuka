"use client";

import { Play, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { films, type Film } from "@/data/films";

const count = new Intl.NumberFormat("en-US");

export function FilmWall() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState<Film | null>(null);
  const railRef = useRef<HTMLUListElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  // On phones the wall is a rail: whichever film is centred is the live one.
  useEffect(() => {
    const rail = railRef.current;
    if (!rail || !window.matchMedia("(max-width: 1023px)").matches) return;
    const watcher = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      { root: rail, threshold: 0.7 }
    );
    rail.querySelectorAll("li").forEach((item) => watcher.observe(item));
    return () => watcher.disconnect();
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (playing && dialog && !dialog.open) dialog.showModal();
  }, [playing]);

  return (
    <>
      <ul
        ref={railRef}
        className="flex snap-x snap-mandatory gap-2 overflow-x-auto px-gutter [scrollbar-width:none] lg:h-[min(80svh,50rem)] lg:snap-none lg:gap-1.5 lg:overflow-visible lg:px-1.5 [&::-webkit-scrollbar]:hidden"
      >
        {films.map((film, i) => (
          <li
            key={film.id}
            data-index={i}
            data-active={active === i}
            onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
            className="group relative w-[74vw] max-w-[22rem] shrink-0 snap-center lg:h-full lg:w-0 lg:max-w-none lg:shrink lg:grow lg:overflow-hidden lg:rounded-md lg:transition-[flex-grow] lg:duration-700 lg:ease-out lg:data-[active=true]:grow-[4.6]"
          >
            <button
              type="button"
              onClick={() => setPlaying(film)}
              onFocus={() => setActive(i)}
              aria-label={`Play ${film.title}`}
              className="block w-full text-left lg:absolute lg:inset-0 lg:focus-visible:outline-offset-[-6px]"
            >
              <Picture film={film} live={active === i} />
              {/* The films carry burned-in captions, so a closed strip keeps its label over that band. */}
              <span className="absolute inset-x-0 bottom-0 hidden h-[34%] bg-ink-soft p-2 transition-opacity duration-300 group-data-[active=true]:opacity-0 lg:block xl:p-3">
                <span className="head line-clamp-[8] text-[0.875rem] leading-[1.08] xl:text-[1.0625rem]">{film.title}</span>
              </span>
              <span className="mt-4 flex flex-col gap-2 lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0 lg:bg-gradient-to-t lg:from-night lg:via-night/85 lg:to-transparent lg:p-5 lg:pt-16 lg:opacity-0 lg:transition-opacity lg:duration-300 lg:group-data-[active=true]:opacity-100 lg:group-data-[active=true]:delay-200">
                <span className="flex flex-col gap-2 lg:w-[min(27rem,30vw)]">
                  <span className="head text-[1.75rem] leading-[0.98] lg:text-[1.5rem] xl:text-[1.75rem]">{film.title}</span>
                  <span className="tnum text-[0.9375rem] text-haze">
                    {film.channel}
                    {film.views ? `, ${count.format(film.views)} views, ${film.averageWatched}% watched` : ""}
                  </span>
                  <span className="mt-1 inline-flex items-center gap-2 text-base font-bold text-sun">
                    <Play size={18} fill="currentColor" aria-hidden /> Watch with sound
                  </span>
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={playing?.title}
        onClose={() => setPlaying(null)}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="m-auto h-[min(92svh,60rem)] max-w-[96vw] overflow-visible bg-transparent p-0 text-paper"
      >
        {playing ? (
          <div className="flex h-full flex-col items-center gap-3">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="btn min-h-[2.75rem] self-end bg-paper px-4 text-ink"
            >
              <X size={18} aria-hidden /> Close
            </button>
            <iframe
              title={playing.title}
              src={`https://www.youtube-nocookie.com/embed/${playing.youtubeId}?autoplay=1&playsinline=1&rel=0`}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              className="aspect-[9/16] min-h-0 max-w-[96vw] flex-1 rounded-md border-0 bg-night"
            />
          </div>
        ) : null}
      </dialog>
    </>
  );
}

function Picture({ film, live }: { film: Film; live: boolean }) {
  const boxRef = useRef<HTMLSpanElement>(null);
  const [near, setNear] = useState(false);
  const [calm, setCalm] = useState(true);

  useEffect(() => {
    setCalm(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const box = boxRef.current;
    if (!box) return;
    const watcher = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting));
    watcher.observe(box);
    return () => watcher.disconnect();
  }, []);

  return (
    <span
      ref={boxRef}
      className="relative block aspect-[9/16] overflow-hidden rounded-md bg-ink-soft lg:absolute lg:inset-0 lg:aspect-auto lg:rounded-none"
    >
      <Image
        src={`/media/films/${film.id}.webp`}
        alt=""
        fill
        unoptimized
        className="object-cover"
        style={{ objectPosition: `${film.focus} 100%` }}
      />
      {live && near && !calm ? (
        <video
          src={`/media/films/${film.id}.mp4`}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: `${film.focus} 100%` }}
        />
      ) : null}
    </span>
  );
}
