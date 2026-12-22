import { ClientList } from "@/components/work/client-list";
import { experiments } from "@/data/lab";
import { archiveProjects, clientProjects } from "@/data/projects";

export function ClientWork() {
  return (
    <section id="work" className="bg-mist py-section text-ink">
      <div className="shell grid gap-8 pb-14 lg:grid-cols-12 lg:items-end">
        <h2 className="head text-head-xl lg:col-span-8">Systems that companies run on.</h2>
        <p className="max-w-prose text-lead lg:col-span-4">
          Approvals, stock, shifts and contracts. The work nobody films, where
          being wrong costs somebody a day.
        </p>
      </div>

      <div className="shell">
        <ClientList projects={clientProjects} />

        <h3 className="head mt-section text-head-md">Also shipped</h3>
        <ul className="mt-6 grid gap-x-14 md:grid-cols-2">
          {archiveProjects.map((project) => (
            <li key={project.id} className="border-t border-slate/40 py-5">
              <p className="flex items-baseline justify-between gap-4 text-xl font-bold">
                {project.name} <span className="tnum text-base font-normal text-slate">{project.year}</span>
              </p>
              <p className="mt-1 max-w-prose text-base leading-relaxed text-slate">{project.description}</p>
            </li>
          ))}
        </ul>

        <h3 className="head mt-section text-head-lg">Still on the bench.</h3>
        <ul className="mt-10 grid gap-10 lg:grid-cols-3 lg:gap-14">
          {experiments.map((item) => (
            <li key={item.name} className="border-t-2 border-ink pt-5">
              <h4 className="head text-head-md">{item.name}</h4>
              <p className="mt-2 text-lg font-bold">{item.line}</p>
              <p className="mt-3 text-base leading-relaxed text-slate">{item.description}</p>
              <p className="mt-4 text-[0.9375rem] font-bold">{item.stack.join(", ")}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
