import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Not Found",
  description: "This page does not exist.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden py-section">
      <span
        aria-hidden
        className="ghost-index pointer-events-none absolute -left-[1vw] top-1/2 z-0 -translate-y-1/2 select-none font-display text-[38vw] leading-none md:text-[26vw]"
      >
        404
      </span>

      <div className="shell relative">
        <div className="flex items-baseline gap-4 border-t border-hairline pt-8">
          <span className="font-mono text-eyebrow text-brass">404</span>
          <span className="eyebrow">Not Found</span>
        </div>

        <h1 className="mt-16 font-display text-display-lg text-balance">
          This page was never{" "}
          <span className="italic brass-text">built.</span>
        </h1>

        <p className="mt-8 max-w-prose text-pretty text-lg leading-relaxed text-bone-dim">
          The address you followed does not resolve to anything here. It may
          have moved, or it may never have existed.
        </p>

        <Link
          href="/"
          data-cursor="Home"
          className="group mt-12 inline-flex items-baseline gap-3 font-display text-2xl transition-colors duration-300 hover:text-brass md:text-3xl"
        >
          <span className="link-underline">Back to the start</span>
          <ArrowUpRight
            className="transition-transform duration-300 ease-editorial group-hover:translate-x-1 group-hover:-translate-y-1"
            strokeWidth={1.25}
          />
        </Link>
      </div>
    </section>
  );
}
