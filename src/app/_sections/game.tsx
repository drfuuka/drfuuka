import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { MergeBoard } from "@/components/game/merge-board";

export function Game() {
  return (
    <section id="game" className="bg-royal py-section">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <h2 className="head text-head-xl">Forty monsters.<br /> Go on, play.</h2>
          <p className="mt-6 max-w-prose text-lead">
            Merge A Monster is the Roblox game I am building: a merge tycoon
            with raids, a central boss and a ladder of forty creatures. This is
            a pocket version with the real cast.
          </p>
          <p className="mt-4 max-w-prose text-base leading-relaxed">
            I do the game design, 32,180 lines of Luau, and the Blender pipeline
            that rigs and animates every creature.
          </p>
          <Link href="/work/merge-a-monster" className="btn mt-8 border-2 border-paper">
            How the ladder works <ArrowRight size={18} aria-hidden />
          </Link>
        </div>
        <div className="lg:col-span-7">
          <MergeBoard />
        </div>
      </div>
    </section>
  );
}
