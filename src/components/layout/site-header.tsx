"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { Magnetic } from "@/components/motion/magnetic";
import { profile } from "@/data/profile";

const nav = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Practice", href: "/#practice" },
  { label: "Contact", href: "/#contact" },
];

export function SiteHeader() {
  const { scrollY } = useScroll();
  const [condensed, setCondensed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (value) => {
    setCondensed(value > 80);
  });

  return (
    <>
      <header
        style={{ viewTransitionName: "site-header" }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-editorial",
          condensed
            ? "border-b border-hairline bg-ink/80 backdrop-blur-xl"
            : "border-b border-transparent"
        )}
      >
        <div className="shell flex items-center justify-between py-5">
          <a
            href="/#top"
            className="group flex items-baseline gap-3"
            aria-label={profile.name}
          >
            <span className="font-display text-lg leading-none tracking-tight">
              {profile.shortName}
            </span>
            <span className="hidden font-mono text-eyebrow uppercase text-bone-faint transition-colors duration-300 group-hover:text-bone-dim sm:inline">
              {profile.role}
            </span>
          </a>

          <nav className="hidden items-center gap-9 md:flex" aria-label="Primary">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="link-underline font-mono text-eyebrow uppercase text-bone-dim transition-colors duration-300 hover:text-bone"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-6">
            <Magnetic className="hidden sm:block">
              <a
                href={profile.cv}
                download
                data-cursor="Download"
                className="inline-flex items-center gap-2 border border-hairline px-4 py-2 font-mono text-eyebrow uppercase text-brass transition-colors duration-300 hover:border-brass/60"
              >
                CV
                <span className="h-1 w-1 rounded-full bg-brass" />
              </a>
            </Magnetic>
            <button
              type="button"
              className="flex flex-col gap-[5px] py-2 md:hidden"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              <span
                className={cn(
                  "h-px w-6 bg-bone transition-transform duration-300 ease-editorial",
                  menuOpen && "translate-y-[3px] rotate-45"
                )}
              />
              <span
                className={cn(
                  "h-px w-6 bg-bone transition-transform duration-300 ease-editorial",
                  menuOpen && "-translate-y-[3px] -rotate-45"
                )}
              />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-center bg-ink px-gutter md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav className="flex flex-col" aria-label="Mobile">
              {nav.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-hairline py-6 font-display text-4xl"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.08 + i * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>
            <a
              href={profile.cv}
              download
              className="mt-10 font-mono text-eyebrow uppercase text-brass"
            >
              Download CV
            </a>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
