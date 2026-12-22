import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BuildScrub } from "@/components/studio/build-scrub";
import { Orbit } from "@/components/studio/orbit";
import { projects } from "@/data/projects";

export function Studio() {
  const studio = projects.find((p) => p.id === "doctor-ground");
  if (!studio) return null;

  return (
    <section id="studio" className="bg-ink">
      <div className="shell grid gap-8 py-section lg:grid-cols-12 lg:items-end">
        <h2 className="head text-head-xl lg:col-span-8">Then I built the studio that makes them.</h2>
        <p className="max-w-prose text-lead lg:col-span-4">
          Doctor Ground turns one sentence into a finished 3D film, on your own
          computer. An AI agent does the legwork. You direct. Keep scrolling to
          watch it build a scene.
        </p>
      </div>

      <BuildScrub />

      <div className="shell py-section">
        <div className="mb-10 grid gap-6 lg:grid-cols-12 lg:items-end">
          <h3 className="head text-head-lg lg:col-span-7">Now take the camera.</h3>
          <p className="max-w-prose text-lead lg:col-span-5">
            Drag the picture. It is a real 3D set, so the street goes on where
            the frame used to stop.
          </p>
        </div>
        <Orbit />
      </div>

      <div className="shell grid gap-10 pb-section lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-8">
          <Image
            src="/media/studio/ui-editor.webp"
            alt="The Doctor Ground editor: a list of shots, the film preview, camera controls and a timeline"
            width={2400}
            height={1500}
            sizes="(max-width: 1023px) 100vw, 66vw"
            className="w-full rounded-md"
          />
        </div>
        <div className="lg:col-span-4">
          <h3 className="head text-head-md">A real product, on sale.</h3>
          <p className="mt-4 text-base leading-relaxed text-haze">
            Server, agent pipeline, editor, desktop app, licences and website.
            I build and sell all of it.
          </p>
          <dl className="mt-8 grid gap-4">
            {studio.facts?.map(({ value, label }) => (
              <div key={label} className="flex items-baseline gap-4 border-t border-slate pt-4">
                <dt className="order-2 text-base text-haze">{label}</dt>
                <dd className="head tnum w-[4.5rem] text-5xl leading-none text-sun">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/work/doctor-ground" className="btn bg-sun text-ink">
              How I built it <ArrowRight size={18} aria-hidden />
            </Link>
            {studio.links?.map(({ href }) => (
              <a key={href} href={href} target="_blank" rel="noreferrer" className="btn border-2 border-slate">
                Visit the site <ArrowUpRight size={18} aria-hidden />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
