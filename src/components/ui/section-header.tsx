import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/cn";

type SectionHeaderProps = {
  index: string;
  label: string;
  title: string;
  description?: string;
  className?: string;
};

export function SectionHeader({
  index,
  label,
  title,
  description,
  className,
}: SectionHeaderProps) {
  return (
    <header
      className={cn(
        "relative overflow-hidden border-t border-hairline pt-8",
        className
      )}
    >
      <span
        aria-hidden
        className="ghost-index pointer-events-none absolute -top-6 right-0 select-none font-display text-[8rem] leading-none md:text-[12rem]"
      >
        {index}
      </span>

      <Reveal className="flex items-baseline gap-4">
        <span className="font-mono text-eyebrow text-brass">{index}</span>
        <span className="eyebrow">{label}</span>
        <span className="h-px flex-1 translate-y-[-2px] bg-hairline" />
      </Reveal>

      <div className="mt-10 grid gap-8 md:grid-cols-12 md:gap-12">
        <Reveal className="md:col-span-7" delay={0.05}>
          <h2 className="font-display text-display-md text-balance">{title}</h2>
        </Reveal>
        {description ? (
          <Reveal className="md:col-span-5 md:pt-2" delay={0.12}>
            <p className="max-w-prose text-pretty text-[0.9375rem] leading-relaxed text-bone-dim">
              {description}
            </p>
          </Reveal>
        ) : null}
      </div>
    </header>
  );
}
