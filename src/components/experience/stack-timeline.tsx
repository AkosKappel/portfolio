"use client";

import { useState } from "react";
import { LogoMark, type LogoRef } from "@/components/ui/tech-logo-mark";

type Tech = { name: string; logo?: LogoRef };

export type StackTimelineProps = {
  jobs: {
    id: string;
    company: string;
    period: string;
    offset: number;
    width: number;
    stack: Tech[];
  }[];
  years: { year: number; offset: number }[];
  filter: Tech[];
  labels: {
    filter: string;
    all: string;
    /** "+3 more" for every possible number, since the plural form depends on it. */
    more: string[];
  };
};

const visible = 8;
const percent = (value: number) => `${(value * 100).toFixed(2)}%`;

function TechTag({ tech, active }: { tech: Tech; active: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs ${active ? "border-accent bg-accent-soft font-semibold" : "border-line"}`}
    >
      {tech.logo ? <LogoMark logo={tech.logo} className="size-3.5" /> : null}
      {tech.name}
    </span>
  );
}

/** The jobs on one time axis with their stacks; choosing a technology highlights where it was used. */
export function StackTimeline({ jobs, years, filter, labels }: StackTimelineProps) {
  const [selected, setSelected] = useState<string>();
  const chip =
    "inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-sm transition-colors hover:bg-accent-soft aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent";

  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <fieldset>
        <legend className="mb-2 text-sm text-muted">{labels.filter}</legend>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={selected === undefined}
            onClick={() => setSelected(undefined)}
            className={chip}
          >
            {labels.all}
          </button>
          {filter.map((tech) => (
            <button
              key={tech.name}
              type="button"
              aria-pressed={selected === tech.name}
              onClick={() => setSelected(selected === tech.name ? undefined : tech.name)}
              className={chip}
            >
              {tech.logo ? <LogoMark logo={tech.logo} className="size-3.5" /> : null}
              {tech.name}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 md:pl-44">
        <div aria-hidden className="relative h-5 border-b border-line text-xs text-muted">
          {years.map(({ year, offset }) => (
            <span
              key={year}
              className="absolute bottom-1 border-l border-line pl-1"
              style={{ left: percent(offset) }}
            >
              {year}
            </span>
          ))}
        </div>
      </div>

      <ol className="mt-4 grid gap-5">
        {jobs.map((job) => {
          const used = selected === undefined || job.stack.some((tech) => tech.name === selected);
          const shown = job.stack.slice(0, visible);
          const extra = job.stack.find((tech) => tech.name === selected);
          if (extra && !shown.includes(extra)) shown.push(extra);
          const hidden = job.stack.length - shown.length;
          return (
            <li
              key={job.id}
              className={`grid gap-2 transition-opacity md:grid-cols-[10rem_1fr] md:gap-4 ${used ? "" : "opacity-35"}`}
            >
              <div>
                <a href={`#${job.id}`} className="font-semibold hover:text-accent">
                  {job.company}
                </a>
                <p className="text-sm text-muted">{job.period}</p>
              </div>
              <div>
                <div className="relative h-3 rounded-full bg-line/50">
                  <span
                    className="absolute inset-y-0 rounded-full bg-accent"
                    style={{ left: percent(job.offset), width: percent(job.width) }}
                  />
                </div>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {shown.map((tech) => (
                    <li key={tech.name}>
                      <TechTag tech={tech} active={tech.name === selected} />
                    </li>
                  ))}
                  {hidden > 0 ? (
                    <li className="self-center text-xs text-muted">{labels.more[hidden]}</li>
                  ) : null}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
