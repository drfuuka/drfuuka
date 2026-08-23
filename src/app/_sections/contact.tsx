"use client";

import { ArrowUpRight } from "lucide-react";
import { Reveal, RevealText } from "@/components/motion/reveal";
import { profile } from "@/data/profile";

export function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden py-section">
      <span
        aria-hidden
        className="ghost-index pointer-events-none absolute -left-[1vw] -top-[4vh] z-0 select-none font-display text-[34vw] leading-none md:text-[24vw]"
      >
        04
      </span>
      <div className="shell relative">
        <Reveal className="flex items-baseline gap-4 border-t border-hairline pt-8">
          <span className="font-mono text-eyebrow text-brass">04</span>
          <span className="eyebrow">Contact</span>
        </Reveal>

        <div className="mt-16">
          <h2 className="font-display text-display-lg text-balance">
            <RevealText text="Have something worth" />
            <br />
            <RevealText text="building well?" wordClassName="italic brass-text" delay={0.15} />
          </h2>
        </div>

        <div className="mt-16 grid gap-12 border-t border-hairline pt-12 md:grid-cols-12">
          <Reveal className="md:col-span-6">
            <p className="max-w-prose text-pretty text-lg leading-relaxed text-bone-dim">
              If you value software that lasts past launch — I&apos;d like to hear
              about it. Tell me what you&apos;re building and where it hurts.
            </p>
            <a
              href={`mailto:${profile.email}`}
              data-cursor="Email"
              className="group mt-10 inline-flex items-baseline gap-3 font-display text-2xl transition-colors duration-300 hover:text-brass md:text-4xl"
            >
              <span className="link-underline">{profile.email}</span>
              <ArrowUpRight
                className="transition-transform duration-300 ease-editorial group-hover:translate-x-1 group-hover:-translate-y-1"
                strokeWidth={1.25}
              />
            </a>
          </Reveal>

          <Reveal className="md:col-span-4 md:col-start-9" delay={0.1}>
            <div className="grid gap-8">
              <div>
                <span className="eyebrow">Elsewhere</span>
                <ul className="mt-4 flex flex-col gap-3">
                  {profile.socials.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target={social.href.startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer"
                        className="link-underline text-sm text-bone transition-colors duration-300 hover:text-brass"
                      >
                        {social.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <span className="eyebrow">Status</span>
                <p className="mt-4 flex items-center gap-2 text-sm text-bone">
                  <span className="h-1.5 w-1.5 rounded-full bg-brass" />
                  {profile.availability}
                </p>
              </div>
              <div>
                <span className="eyebrow">Résumé</span>
                <a
                  href={profile.cv}
                  download
                  className="link-underline mt-4 block text-sm text-bone transition-colors duration-300 hover:text-brass"
                >
                  Download CV (PDF)
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
