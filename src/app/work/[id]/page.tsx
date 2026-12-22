import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MonsterLadder } from "@/components/game/monster-ladder";
import { caseStudies } from "@/data/projects";
import { profile } from "@/data/profile";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = caseStudies.find((p) => p.id === id);
  if (!project) return {};
  return { title: project.name, description: project.tagline };
}

export default async function CaseStudy({ params }: Props) {
  const { id } = await params;
  const index = caseStudies.findIndex((p) => p.id === id);
  const project = caseStudies[index];
  if (!project) notFound();

  const next = caseStudies[(index + 1) % caseStudies.length];
  const { background, text, accent } = project.theme;
  const back = project.group === "client" ? "/#work" : "/";

  return (
    <main style={{ backgroundColor: background, color: text }} className="-mb-bar min-h-screen">
      <header className="shell flex items-center justify-between gap-6 py-5 text-base font-bold">
        <Link href={back} className="line-link inline-flex min-h-[2.75rem] items-center gap-2">
          <ArrowLeft size={18} aria-hidden /> All work
        </Link>
        <a href={`mailto:${profile.email}`} className="line-link">
          Email me
        </a>
      </header>

      <div className="shell pb-16 pt-[clamp(2rem,7vw,6rem)]">
        <h1 className="head text-[clamp(3.25rem,15vw,16rem)] leading-[0.8] tracking-[-0.015em]">{project.name}</h1>
        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="text-[clamp(1.5rem,2.4vw,2.25rem)] font-bold leading-tight">{project.tagline}</p>
            <p className="mt-5 max-w-[44rem] text-lead">{project.description}</p>
            {project.links?.length ? (
              <div className="mt-8 flex flex-wrap gap-3">
                {project.links.map(({ label, href }) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="btn text-ink"
                    style={{ backgroundColor: accent }}
                  >
                    {label} <ArrowUpRight size={18} aria-hidden />
                  </a>
                ))}
              </div>
            ) : null}
          </div>
          <dl className="grid content-start gap-4 text-base lg:col-span-5">
            <Row name="Role" value={project.role} />
            <Row name="For" value={project.company} />
            <Row name="When" value={project.period} />
            <Row name="Built with" value={project.stack.join(", ")} />
          </dl>
        </div>
      </div>

      {project.facts ? (
        <dl className="shell grid gap-8 py-10 sm:grid-cols-3">
          {project.facts.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse justify-end">
              <dt className="mt-2 max-w-[16rem] text-lg">{label}</dt>
              <dd className="head tnum text-[clamp(4rem,9vw,9rem)] leading-[0.82]" style={{ color: accent }}>
                {value}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}

      {project.id === "merge-a-monster" ? <MonsterLadder /> : null}

      {project.notes ? (
        <div className="shell grid gap-10 py-16 lg:grid-cols-3 lg:gap-14">
          {project.notes.map(({ title, body }) => (
            <div key={title}>
              <h2 className="head text-head-md">{title}</h2>
              <p className="mt-4 text-lg leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      ) : null}

      <div className="shell grid gap-16 pb-section pt-8 lg:gap-24">
        {project.galleries.map((shot) => (
          <figure key={shot.url} className="grid gap-6 lg:grid-cols-12 lg:gap-14">
            <figcaption className="lg:col-span-4 lg:pt-2">
              <h2 className="head text-head-md">{shot.title}</h2>
              <p className="mt-3 max-w-prose text-base leading-relaxed">{shot.description}</p>
            </figcaption>
            <Image
              src={shot.url}
              alt={`${project.name}: ${shot.title}`}
              width={shot.width}
              height={shot.height}
              sizes="(max-width: 1023px) 100vw, 66vw"
              className="w-full rounded-md lg:col-span-8"
            />
          </figure>
        ))}
      </div>

      <Link
        href={`/work/${next.id}`}
        className="group block focus-visible:outline-offset-[-6px]"
        style={{ backgroundColor: next.theme.background, color: next.theme.text }}
      >
        <span className="shell block border-t-2 border-current py-section">
          <span className="block text-lead font-bold">Next</span>
          <span className="head flex items-center justify-between gap-4 text-[clamp(2.75rem,10.5vw,11rem)] leading-[0.92] tracking-[-0.015em]">
            {next.name}
            <ArrowRight
              aria-hidden
              strokeWidth={2.5}
              className="h-[0.6em] w-[0.6em] shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-3"
            />
          </span>
        </span>
      </Link>
    </main>
  );
}

function Row({ name, value }: { name: string; value: string }) {
  return (
    <div className="grid grid-cols-[7rem_1fr] gap-4 border-t border-current/30 pt-4">
      <dt>{name}</dt>
      <dd className="font-bold">{value}</dd>
    </div>
  );
}
