import { profile } from "@/data/profile";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-hairline">
      <div className="shell pb-10 pt-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <a
              href="/#top"
              data-cursor="Top"
              className="group inline-flex flex-col"
            >
              <span className="font-mono text-eyebrow uppercase text-bone-faint">
                Back to top
              </span>
              <span className="mt-2 font-display text-5xl leading-none transition-colors duration-300 group-hover:text-brass md:text-7xl">
                {profile.shortName}
                <span className="text-bone-downplayed">.</span>
              </span>
            </a>
          </div>

          <div className="md:col-span-3">
            <span className="eyebrow">Colophon</span>
            <p className="mt-4 text-sm leading-relaxed text-bone-dim">
              Designed &amp; built by hand. Next.js, TypeScript, Tailwind, Framer
              Motion. Type set in Instrument Serif, Inter &amp; JetBrains Mono.
            </p>
          </div>

          <div className="md:col-span-3">
            <span className="eyebrow">Elsewhere</span>
            <ul className="mt-4 flex flex-col gap-2">
              {profile.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="link-underline text-sm text-bone-dim transition-colors duration-300 hover:text-brass"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-hairline pt-6 font-mono text-eyebrow uppercase text-bone-faint sm:flex-row sm:items-center sm:justify-between">
          <span>
            &copy; {year} {profile.name}
          </span>
          <span>{profile.location} · {profile.timezone.split("/")[1]}</span>
        </div>
      </div>
    </footer>
  );
}
