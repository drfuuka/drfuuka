"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import type { Project } from "@/data/projects";
import { useNear } from "@/lib/use-near";

export function ClientList({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0);
  const frameRef = useRef<HTMLDivElement>(null);
  const near = useNear(frameRef, "60% 0px");

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      <ul className="lg:col-span-6">
        {projects.map((project, i) => (
          <li key={project.id} className="border-t-2 border-ink last:border-b-2">
            <Link
              href={`/work/${project.id}`}
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="group block py-6"
            >
              <span className="flex items-baseline justify-between gap-3 sm:gap-6">
                <span className="head text-head-lg transition-colors duration-200 group-hover:text-royal group-focus-visible:text-royal">
                  {project.name}
                </span>
                <span className="tnum text-lg font-bold">{project.year}</span>
              </span>
              <span className="mt-3 block text-lead text-slate">{project.tagline}</span>
              <Image
                src={project.galleries[0].url}
                alt=""
                width={project.galleries[0].width}
                height={project.galleries[0].height}
                sizes="100vw"
                className="mt-5 aspect-[16/10] w-full rounded-md object-cover object-left-top lg:hidden"
              />
            </Link>
          </li>
        ))}
      </ul>
      <div className="hidden lg:col-span-6 lg:block">
        <div className="sticky top-[12svh]">
          <div ref={frameRef} className="relative aspect-[16/10.6] overflow-hidden rounded-md bg-paper">
            {near &&
              projects.map((project, i) => (
                <Image
                  key={project.id}
                  src={project.galleries[0].url}
                  alt={i === active ? `${project.name}: ${project.galleries[0].title}` : ""}
                  fill
                  loading="eager"
                  sizes="50vw"
                  className="object-cover object-left-top transition-[clip-path] duration-500 ease-out"
                  style={{ clipPath: i <= active ? "inset(0 0 0 0)" : "inset(100% 0 0 0)" }}
                />
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
