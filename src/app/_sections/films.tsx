import Image from "next/image";
import { FilmWall } from "@/components/films/film-wall";
import { earlyFilms, measuredFilms, measuredViews } from "@/data/films";

export function Films() {
  return (
    <section id="films" className="bg-night py-section">
      <div className="shell grid gap-8 pb-14 lg:grid-cols-12 lg:items-end">
        <h2 className="head text-head-xl lg:col-span-8">I direct stickman films.</h2>
        <div className="max-w-prose lg:col-span-4">
          <p className="text-lead">
            True stories of people who found the hole in the rules, told in
            about a minute. I pick the story, direct it and finish it.
          </p>
          <p className="tnum mt-4 text-base text-haze">
            {measuredViews.toLocaleString("en-US")} views on the first {measuredFilms.length} films
            measured, as of 11 December 2026.
          </p>
        </div>
      </div>

      <FilmWall />

      <div className="shell mt-section grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h3 className="head text-head-md">Before the studio, there was code.</h3>
          <p className="mt-4 max-w-prose text-base leading-relaxed text-haze">
            Nine earlier films, staged frame by frame in TypeScript with
            Three.js and Remotion. Each one taught me what the studio had to do
            by itself.
          </p>
        </div>
        <ul className="grid grid-cols-3 gap-2 sm:grid-cols-5 lg:col-span-8 lg:grid-cols-9">
          {earlyFilms.map((film) => (
            <li key={film.id} className="relative aspect-[9/16] overflow-hidden rounded">
              <Image
                src={`/media/early/${film.id}.webp`}
                alt={film.title}
                title={film.title}
                fill
                unoptimized
                className="object-cover"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
