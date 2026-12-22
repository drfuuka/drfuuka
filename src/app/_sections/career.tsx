import { CareerTimeline } from "@/components/career/career-timeline";
import { capabilities } from "@/data/capabilities";

export function Career() {
  return (
    <section id="experience" className="bg-tomato py-section text-ink">
      <div className="shell">
        <h2 className="head max-w-[13ch] text-head-xl">Seven years, seven rooms, one standard.</h2>
        <p className="mb-14 mt-6 max-w-prose text-lead font-medium">
          From print design to healthcare and enterprise platforms. The
          discipline stayed the same while the responsibility grew.
        </p>

        <CareerTimeline />

        <h3 className="head mt-section text-head-lg">What you can hand me.</h3>
        <dl className="mt-8 border-b-2 border-ink">
          {capabilities.map(({ title, summary, stack }) => (
            <div key={title} className="grid gap-3 border-t-2 border-ink py-7 lg:grid-cols-12 lg:gap-10">
              <dt className="head text-head-md lg:col-span-4">{title}</dt>
              <dd className="text-lg leading-snug lg:col-span-5">{summary}</dd>
              <dd className="text-base font-bold leading-relaxed lg:col-span-3">{stack.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
