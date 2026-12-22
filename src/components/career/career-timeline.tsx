"use client";

import { useState } from "react";
import { experiences, type Experience } from "@/data/experience";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const FIRST_YEAR = 2019;
const LAST_YEAR = 2026;
const TOTAL = (LAST_YEAR - FIRST_YEAR + 1) * 12;
const YEARS = Array.from({ length: LAST_YEAR - FIRST_YEAR + 1 }, (_, i) => FIRST_YEAR + i);

/** "Jun 2024" becomes the number of months since January 2019. */
function monthIndex(date: string) {
  if (date === "Present") return TOTAL;
  const [month, year] = date.split(" ");
  return (Number(year) - FIRST_YEAR) * 12 + MONTHS.indexOf(month);
}

function span(experience: Experience) {
  const starts = experience.roles.map((role) => monthIndex(role.startDate));
  const ends = experience.roles.map((role) => monthIndex(role.endDate));
  return { start: Math.min(...starts), end: Math.max(...ends) };
}

const afterHours = [
  { name: "Finnel", start: "Jun 2026" },
  { name: "Merge A Monster", start: "Aug 2026" },
  { name: "Films", start: "Nov 2026" },
  { name: "Doctor Ground", start: "Dec 2026" },
];

const at = (month: number) => `${(month / TOTAL) * 100}%`;
const jobs = experiences.map((experience, index) => ({ experience, index, ...span(experience) }));
const freelance = (experience: Experience) => experience.employmentType === "Freelance";

export function CareerTimeline() {
  const [selected, setSelected] = useState(0);
  const current = experiences[selected];

  return (
    <>
      <div className="hidden lg:block">
        <div className="rounded-lg bg-ink p-4 text-paper">
          <div className="relative ml-32 h-8 text-[0.9375rem]">
            {YEARS.map((year, i) => (
              <span key={year} className="tnum absolute top-0 text-haze" style={{ left: at(i * 12) }}>
                {year}
              </span>
            ))}
          </div>

          <Track label="Day job">
            {jobs
              .filter(({ experience }) => !freelance(experience))
              .map((job) => (
                <Clip key={job.index} {...job} selected={selected === job.index} onSelect={setSelected} />
              ))}
          </Track>
          <Track label="Freelance">
            {jobs
              .filter(({ experience }) => freelance(experience))
              .map((job) => (
                <Clip key={job.index} {...job} selected={selected === job.index} onSelect={setSelected} />
              ))}
          </Track>

          <div className="mt-1.5 flex">
            <p className="w-32 shrink-0 pt-3 text-[0.9375rem] font-bold">After hours</p>
            <div className="relative flex-1 rounded bg-ink-soft py-2">
              {afterHours.map(({ name, start }) => (
                <div key={name} className="relative h-8">
                  <span
                    className="absolute inset-y-1 right-0 rounded-sm bg-sun"
                    style={{ left: at(monthIndex(start)) }}
                  />
                  <span
                    className="absolute inset-y-0 flex items-center pr-3 text-[0.9375rem] font-bold"
                    style={{ right: `calc(100% - ${at(monthIndex(start))})` }}
                  >
                    {name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 min-h-[27rem]" aria-live="polite">
          <Details experience={current} />
        </div>
      </div>

      <ol className="lg:hidden">
        {experiences.map((experience) => (
          <li key={experience.company} className="border-t-2 border-ink py-7">
            <Details experience={experience} />
          </li>
        ))}
      </ol>
    </>
  );
}

function Track({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mt-1.5 flex">
      <p className="flex w-32 shrink-0 items-center text-[0.9375rem] font-bold">{label}</p>
      <div className="relative h-16 flex-1 rounded bg-ink-soft">{children}</div>
    </div>
  );
}

function Clip({
  experience,
  index,
  start,
  end,
  selected,
  onSelect,
}: {
  experience: Experience;
  index: number;
  start: number;
  end: number;
  selected: boolean;
  onSelect: (index: number) => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={() => onSelect(index)}
      title={experience.company}
      className="absolute inset-y-1 overflow-hidden rounded bg-mist px-2.5 text-left text-[0.9375rem] font-bold leading-tight text-ink transition-colors hover:bg-paper focus-visible:z-10 focus-visible:outline-paper aria-pressed:bg-tomato"
      style={{ left: at(start), width: `calc(${at(end - start)} - 3px)` }}
    >
      <span className="line-clamp-2">{experience.company}</span>
    </button>
  );
}

function Details({ experience }: { experience: Experience }) {
  const place = [experience.employmentType, experience.locationType, experience.location]
    .filter(Boolean)
    .join(", ");

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
      <div className="lg:col-span-5">
        <h3 className="head text-head-lg">{experience.company}</h3>
        {experience.client ? <p className="mt-3 text-lead font-bold">Embedded with {experience.client}</p> : null}
        {place ? <p className="mt-2 text-base">{place}</p> : null}
      </div>
      <div className="grid gap-9 lg:col-span-7">
        {experience.roles.map((role) => (
          <div key={role.title}>
            <p className="text-xl font-bold">{role.title}</p>
            <p className="tnum mt-1 text-base">
              {role.startDate} to {role.endDate === "Present" ? "now" : role.endDate}
            </p>
            <ul className="mt-4 grid gap-2 text-base leading-relaxed">
              {role.highlights.map((item) => (
                <li key={item} className="grid grid-cols-[1rem_1fr]">
                  <span aria-hidden className="mt-[0.7em] h-[3px] w-2 bg-ink" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
