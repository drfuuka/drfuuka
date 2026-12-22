import { HeroStage } from "@/components/stickman/hero-stage";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section
      id="top"
      className="relative h-[calc(100svh-2.75rem)] max-h-[72rem] min-h-[34rem] overflow-hidden bg-sun text-ink"
    >
      <header className="shell relative z-10 flex items-center justify-between gap-6 py-5 text-[clamp(0.8125rem,4.1vw,1rem)] font-bold">
        <span>{profile.name}</span>
        <nav aria-label="Quick links" className="flex gap-5 md:gap-8">
          <a className="line-link hidden sm:inline" href="#work">
            Client work
          </a>
          <a className="line-link" href={profile.cv} download>
            Download CV
          </a>
        </nav>
      </header>

      <div data-hero-copy className="shell relative z-10 mt-[clamp(0.75rem,4svh,3.5rem)]">
        <h1 className="sr-only">{profile.name}, software engineer in Jakarta</h1>
        <p className="head-wide max-w-[15ch] text-[clamp(2rem,3.9vw,4.25rem)] leading-[1.02] tracking-[-0.025em] text-balance sm:max-w-[17ch]">
          Software engineer. I also make worlds.
        </p>
        <p className="mt-5 max-w-[34rem] text-lead">
          Enterprise apps at NTT DATA by day. After hours: animated films, the
          studio that makes them, a monster game and a finance app.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a className="btn bg-ink text-paper" href={`mailto:${profile.email}`}>
            Email me
          </a>
          <a className="btn border-2 border-ink" href="#films">
            See the work
          </a>
        </div>
      </div>

      <HeroStage />
    </section>
  );
}
