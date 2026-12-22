import type { Metadata } from "next";
import Link from "next/link";
import { HeroStage } from "@/components/stickman/hero-stage";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="relative -mb-bar h-svh min-h-[34rem] overflow-hidden bg-sun text-ink">
      <div className="shell relative z-10 pt-[12svh]">
        <h1 className="head text-head-lg">This set was never built.</h1>
        <p className="mt-4 max-w-prose text-lead">
          The address leads nowhere. The crew is still at work on the main
          page.
        </p>
        <Link href="/" className="btn mt-7 bg-ink text-paper">
          Back to the start
        </Link>
      </div>
      <HeroStage />
    </main>
  );
}
