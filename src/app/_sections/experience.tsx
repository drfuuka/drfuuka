"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { experiences } from "@/data/experience";
import { cn } from "@/lib/cn";

const ease = [0.22, 1, 0.36, 1] as const;

export function Experience() {
  const [open, setOpen] = useState<string | null>(experiences[0].company);

  return (
    <section id="experience" className="scroll-mt-24 py-section">
      <div className="shell">
        <SectionHeader
          index="02"
          label="Trajectory"
          title="Six years, four rooms, one standard."
          description="From print design to a multinational insurance app — the through-line is the same discipline applied to a growing surface of responsibility."
        />
      </div>

      <div className="shell mt-16">
        <ul>
          {experiences.map((exp, i) => {
            const isOpen = open === exp.company;
            const span = `${exp.roles[exp.roles.length - 1].startDate} — ${exp.roles[0].endDate}`;

            return (
              <Reveal as="li" key={exp.company} delay={i * 0.05}>
                <div className="border-t border-hairline last:border-b">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : exp.company)}
                    className="group grid w-full grid-cols-12 items-baseline gap-4 py-8 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="col-span-1 font-mono text-xs text-brass">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="col-span-11 md:col-span-5">
                      <span
                        className={cn(
                          "font-display text-2xl leading-tight transition-colors duration-300 md:text-3xl",
                          isOpen ? "text-bone" : "text-bone group-hover:text-brass"
                        )}
                      >
                        {exp.company}
                      </span>
                      {exp.client ? (
                        <span className="mt-1 block font-mono text-eyebrow uppercase text-bone-faint">
                          Embedded / {exp.client}
                        </span>
                      ) : null}
                    </span>
                    <span className="col-span-6 hidden font-mono text-xs text-bone-dim md:col-span-3 md:block">
                      {exp.employmentType} · {exp.locationType}
                    </span>
                    <span className="col-span-11 col-start-2 flex items-center justify-between md:col-span-3 md:col-start-auto">
                      <span className="font-mono text-xs text-bone-faint">
                        {span}
                      </span>
                      <span
                        className={cn(
                          "ml-4 h-px w-4 bg-bone-dim transition-transform duration-500 ease-editorial",
                          isOpen && "rotate-90"
                        )}
                      />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.55, ease }}
                        className="overflow-hidden"
                      >
                        <div className="grid gap-10 pb-12 md:grid-cols-12 md:pl-[calc(8.333%)]">
                          {exp.roles.map((role) => (
                            <div
                              key={role.title}
                              className="md:col-span-11 md:col-start-1"
                            >
                              <div className="flex flex-wrap items-baseline justify-between gap-2 border-l border-brass/40 pl-5">
                                <h3 className="font-display text-xl">
                                  {role.title}
                                </h3>
                                <span className="font-mono text-xs text-bone-faint">
                                  {role.startDate} — {role.endDate}
                                </span>
                              </div>
                              <ul className="mt-5 grid gap-3 pl-5 md:grid-cols-2 md:gap-x-10">
                                {role.highlights.map((h, hi) => (
                                  <li
                                    key={hi}
                                    className="flex gap-3 text-sm leading-relaxed text-bone-dim"
                                  >
                                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brass/60" />
                                    <span className="text-pretty">{h}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
