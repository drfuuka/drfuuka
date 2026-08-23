import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { capabilities, stack } from "@/data/capabilities";

export function Practice() {
  return (
    <section id="practice" className="scroll-mt-24 py-section">
      <div className="shell">
        <SectionHeader
          index="03"
          label="Practice"
          title="What I actually do all day."
          description="Not a tag cloud. Three disciplines I take end to end, and the tools I reach for when the problem calls for them."
        />

        <div className="mt-20 grid gap-px overflow-hidden border border-hairline bg-hairline md:grid-cols-3">
          {capabilities.map((cap, i) => (
            <Reveal key={cap.title} delay={i * 0.08}>
              <div className="group relative flex h-full flex-col overflow-hidden bg-ink p-8 transition-colors duration-500 hover:bg-ink-raised">
                <span
                  aria-hidden
                  className="absolute right-0 top-0 h-10 w-10 origin-top-right scale-0 border-r border-t border-brass/50 transition-transform duration-500 ease-editorial group-hover:scale-100"
                />
                <span className="ghost-index pointer-events-none absolute -bottom-6 right-2 font-display text-8xl transition-opacity duration-500 group-hover:opacity-60">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-mono text-eyebrow text-brass">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 font-display text-2xl leading-tight transition-colors duration-500 group-hover:text-brass">
                  {cap.title}
                </h3>
                <p className="mt-4 flex-1 text-pretty text-sm leading-relaxed text-bone-dim">
                  {cap.summary}
                </p>
                <ul className="mt-8 flex flex-wrap gap-x-3 gap-y-1.5 border-t border-hairline pt-6">
                  {cap.stack.map((tech) => (
                    <li key={tech} className="font-mono text-xs text-bone-faint">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="group/marquee mt-20 flex flex-col gap-5 border-y border-hairline py-9">
        <div className="relative flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <div className="flex shrink-0 animate-marquee items-center gap-14 pr-14 group-hover/marquee:[animation-play-state:paused]">
            {[...stack, ...stack].map((item, i) => (
              <div key={`${item.name}-${i}`} className="flex items-center gap-3">
                <Image
                  src={item.icon}
                  alt=""
                  width={22}
                  height={22}
                  className="opacity-70"
                />
                <span className="font-display text-xl text-bone-dim">
                  {item.name}
                </span>
                <span className="font-mono text-xs text-brass/70">
                  {item.years}y
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="relative flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <div className="flex shrink-0 animate-marquee-reverse items-center gap-14 pr-14 group-hover/marquee:[animation-play-state:paused]">
            {[...stack].reverse().concat([...stack].reverse()).map((item, i) => (
              <div
                key={`r-${item.name}-${i}`}
                className="flex items-center gap-3 opacity-60"
              >
                <Image
                  src={item.icon}
                  alt=""
                  width={18}
                  height={18}
                  className="opacity-60"
                />
                <span className="font-mono text-sm uppercase tracking-wide text-bone-faint">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
