"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { Lightbox } from "@/components/ui/lightbox";
import {
  archiveProjects,
  featuredProjects,
  type Gallery,
  type ProjectLink,
} from "@/data/projects";
import { cn } from "@/lib/cn";
import { setTransitionName, startViewTransition } from "@/lib/view-transition";

const ease = [0.22, 1, 0.36, 1] as const;

type Layout = "editorial" | "index";

export function SelectedWork() {
  const [layout, setLayout] = useState<Layout>("editorial");
  const [lightbox, setLightbox] = useState<{
    items: Gallery[];
    index: number | null;
  }>({ items: [], index: null });

  const originRef = useRef<HTMLElement | null>(null);

  const clearOrigin = () => {
    setTransitionName(originRef.current, "");
  };

  const openLightbox = (
    items: Gallery[],
    index: number,
    origin?: HTMLElement | null
  ) => {
    originRef.current = origin ?? null;
    // Old snapshot: the cover owns the shared name.
    setTransitionName(originRef.current, "work-frame");

    startViewTransition(
      () => {
        // New snapshot: hand the name over to the lightbox frame.
        clearOrigin();
        flushSync(() => setLightbox({ items, index }));
      },
      { onFinish: clearOrigin }
    );
  };

  const closeLightbox = () => {
    startViewTransition(
      () => {
        flushSync(() => setLightbox((prev) => ({ ...prev, index: null })));
        // New snapshot: the cover takes the name back.
        setTransitionName(originRef.current, "work-frame");
      },
      { onFinish: clearOrigin }
    );
  };

  const switchLayout = (next: Layout) => {
    if (next === layout) return;
    startViewTransition(() => flushSync(() => setLayout(next)), {
      type: "layout",
    });
  };

  return (
    <section id="work" className="shell scroll-mt-24 py-section">
      <SectionHeader
        index="01"
        label="Selected Work"
        title="Systems built to survive the second year."
        description="A subset of shipped product. Each one leans on a hard problem — approval graphs, milligram stock resolution, real-time attendance — solved to hold up in production."
      />

      <div className="mt-12 flex items-center justify-between border-y border-hairline py-4">
        <span className="eyebrow">
          {String(featuredProjects.length).padStart(2, "0")} case studies
        </span>
        <div className="flex items-center gap-1">
          {(["editorial", "index"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => switchLayout(mode)}
              aria-pressed={layout === mode}
              className={cn(
                "px-3 py-1.5 font-mono text-eyebrow uppercase transition-colors duration-300",
                layout === mode
                  ? "text-brass"
                  : "text-bone-faint hover:text-bone-dim"
              )}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {layout === "index" ? (
        <ul className="mt-12">
          {featuredProjects.map((project, i) => {
            const hasGallery = project.galleries.length > 0;
            return (
              <li key={project.id}>
                <button
                  type="button"
                  disabled={!hasGallery}
                  onClick={() =>
                    hasGallery
                      ? openLightbox(project.galleries, 0, null)
                      : undefined
                  }
                  data-cursor={hasGallery ? "View" : undefined}
                  className="group grid w-full grid-cols-12 items-baseline gap-4 border-b border-hairline py-7 text-left transition-colors duration-500 hover:border-brass/40 disabled:cursor-default"
                >
                  <span className="col-span-1 font-mono text-xs text-brass">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="col-span-11 font-display text-2xl transition-colors duration-300 group-hover:text-brass md:col-span-4 md:text-3xl">
                    {project.name}
                  </span>
                  <span className="col-span-8 col-start-2 text-sm text-bone-dim md:col-span-4 md:col-start-auto">
                    {project.tagline}
                  </span>
                  <span className="col-span-3 text-right font-mono text-xs text-bone-faint md:col-span-3">
                    {project.year}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      ) : (
      <div className="mt-20 flex flex-col gap-24 md:gap-32">
        {featuredProjects.map((project, i) => {
          const hasGallery = project.galleries.length > 0;
          const flip = i % 2 === 1;

          return (
            <article
              key={project.id}
              className="group grid items-center gap-8 md:grid-cols-12 md:gap-14"
            >
              <div className={cn("md:col-span-7", flip && "md:order-2")}>
                {hasGallery ? (
                  <Cover
                    project={project.name}
                    gallery={project.galleries[0]}
                    onClick={(el) => openLightbox(project.galleries, 0, el)}
                    count={project.galleries.length}
                  />
                ) : (
                  <Placeholder name={project.name} />
                )}
              </div>

              <div className={cn("md:col-span-5", flip && "md:order-1")}>
                <Reveal>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-eyebrow text-brass">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-mono text-eyebrow uppercase text-bone-faint">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-4xl leading-none md:text-5xl">
                    {project.name}
                  </h3>
                  <p className="mt-3 font-display text-lg italic text-bone-dim">
                    {project.tagline}
                  </p>

                  <p className="mt-6 max-w-prose text-pretty text-sm leading-relaxed text-bone-dim">
                    {project.description}
                  </p>

                  <dl className="mt-8 grid grid-cols-2 gap-y-5 border-t border-hairline pt-6">
                    <div>
                      <dt className="eyebrow">Role</dt>
                      <dd className="mt-2 text-sm">{project.role}</dd>
                    </div>
                    <div>
                      <dt className="eyebrow">Client</dt>
                      <dd className="mt-2 text-sm">{project.company}</dd>
                    </div>
                  </dl>

                  <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2">
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="font-mono text-xs text-bone-faint"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  {hasGallery || project.links?.length ? (
                    <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
                      {hasGallery ? (
                        <button
                          type="button"
                          onClick={() =>
                            openLightbox(project.galleries, 0, null)
                          }
                          className="group/btn flex items-center gap-2 font-mono text-eyebrow uppercase text-bone transition-colors duration-300 hover:text-brass"
                        >
                          View {project.galleries.length} frame
                          {project.galleries.length > 1 ? "s" : ""}
                          <ArrowUpRight
                            size={14}
                            strokeWidth={1.5}
                            className="transition-transform duration-300 ease-editorial group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                          />
                        </button>
                      ) : null}
                      <ProjectLinks links={project.links} name={project.name} />
                    </div>
                  ) : null}
                </Reveal>
              </div>
            </article>
          );
        })}
      </div>
      )}

      <Archive />

      <Lightbox
        items={lightbox.items}
        index={lightbox.index}
        onClose={closeLightbox}
        onNavigate={(index) => setLightbox((prev) => ({ ...prev, index }))}
      />
    </section>
  );
}

function ProjectLinks({
  links,
  name,
}: {
  links?: ProjectLink[];
  name: string;
}) {
  if (!links?.length) return null;

  return (
    <>
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noreferrer"
          data-cursor={link.label}
          aria-label={`${name} — ${link.label}`}
          className="group/link flex items-center gap-2 font-mono text-eyebrow uppercase text-bone transition-colors duration-300 hover:text-brass"
        >
          {link.label}
          <ArrowUpRight
            size={14}
            strokeWidth={1.5}
            className="transition-transform duration-300 ease-editorial group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
          />
        </a>
      ))}
    </>
  );
}

function Cover({
  project,
  gallery,
  onClick,
  count,
}: {
  project: string;
  gallery: Gallery;
  onClick: (el: HTMLElement) => void;
  count: number;
}) {
  const reduced = useReducedMotion();

  return (
    <motion.button
      type="button"
      onClick={(e) => onClick(e.currentTarget)}
      data-cursor="View"
      className="noise-panel relative block w-full overflow-hidden border border-hairline bg-ink-raised"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={{ duration: reduced ? 0 : 1, ease }}
      aria-label={`View ${project} gallery`}
    >
      <div className="aspect-[16/10] overflow-hidden">
        <motion.div
          className="h-full w-full"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          whileInView={{ clipPath: "inset(0 0 0% 0)" }}
          viewport={{ once: true, margin: "-12% 0px" }}
          transition={{ duration: reduced ? 0 : 1.1, ease }}
        >
          <Image
            src={gallery.url}
            alt={`${project} — ${gallery.title}`}
            width={1600}
            height={1000}
            sizes="(max-width: 768px) 100vw, 58vw"
            className="h-full w-full scale-[1.05] object-cover object-top grayscale-[0.35] transition-all duration-[900ms] ease-editorial group-hover:scale-100 group-hover:grayscale-0"
          />
        </motion.div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-hairline bg-ink/70 px-5 py-3 backdrop-blur-md">
        <span className="font-mono text-eyebrow uppercase text-bone-dim">
          {gallery.title}
        </span>
        <span className="font-mono text-eyebrow uppercase text-brass">
          {String(count).padStart(2, "0")} frames
        </span>
      </div>
    </motion.button>
  );
}

function Placeholder({ name }: { name: string }) {
  return (
    <Reveal>
      <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden border border-hairline bg-ink-raised">
        <div
          aria-hidden
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "repeating-linear-gradient(135deg, rgba(237,233,227,0.04) 0px, rgba(237,233,227,0.04) 1px, transparent 1px, transparent 14px)",
          }}
        />
        <span className="relative font-display text-6xl text-bone-downplayed">
          {name}
        </span>
      </div>
    </Reveal>
  );
}

function Archive() {
  return (
    <div className="mt-28 border-t border-hairline pt-8">
      <Reveal>
        <span className="eyebrow">Also shipped</span>
      </Reveal>
      <ul className="mt-6">
        {archiveProjects.map((project, i) => (
          <Reveal as="li" key={project.id} delay={i * 0.04}>
            <div className="group grid grid-cols-12 items-baseline gap-4 border-b border-hairline py-6 transition-colors duration-500 hover:border-bone-downplayed">
              <span className="col-span-1 font-mono text-xs text-bone-faint">
                {String(featuredProjects.length + i + 1).padStart(2, "0")}
              </span>
              <span className="col-span-7 font-display text-xl transition-colors duration-300 group-hover:text-brass md:col-span-4 md:text-2xl">
                {project.name}
              </span>
              <span className="col-span-4 hidden text-sm text-bone-dim md:block md:col-span-4">
                {project.tagline}
              </span>
              <span className="col-span-4 flex items-baseline justify-end gap-3 text-right font-mono text-xs text-bone-faint md:col-span-3">
                {project.year}
                {project.links?.length ? (
                  <a
                    href={project.links[0].href}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor={project.links[0].label}
                    aria-label={`${project.name} — ${project.links[0].label}`}
                    className="text-bone-faint transition-colors duration-300 hover:text-brass"
                  >
                    <ArrowUpRight size={13} strokeWidth={1.5} />
                  </a>
                ) : null}
              </span>
            </div>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}
