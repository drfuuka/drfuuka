import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CaptureDemo } from "@/components/finnel/capture-demo";
import { projects } from "@/data/projects";

export function Finnel() {
  const finnel = projects.find((p) => p.id === "finnel");
  if (!finnel) return null;

  return (
    <section id="finnel" className="bg-ledger py-section">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <h2 className="head text-head-xl">Money, as fast as a text.</h2>
          <p className="mt-6 max-w-prose text-lead">
            Finnel is a personal finance system I designed and built end to end:
            wallets, budgets, debt, goals, and an assistant that would rather
            ask than make up a number.
          </p>
          <dl className="mt-10 grid grid-cols-3 gap-4">
            {finnel.facts?.map(({ value, label }) => (
              <div key={label} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 text-base text-haze">{label}</dt>
                <dd className="head tnum text-6xl leading-none text-ledger-bright md:text-7xl">{value}</dd>
              </div>
            ))}
          </dl>
          <Link href="/work/finnel" className="btn mt-10 bg-ledger-bright text-ledger">
            Read the case study <ArrowRight size={18} aria-hidden />
          </Link>
        </div>
        <div className="lg:col-span-6">
          <CaptureDemo />
        </div>
      </div>
      <div className="shell mt-section">
        <Image
          src="/assets/project-galleries/finnel-hero.jpeg"
          alt="Finnel's landing page, with the dashboard below the headline"
          width={2000}
          height={1225}
          sizes="100vw"
          className="w-full rounded-lg"
        />
      </div>
    </section>
  );
}
