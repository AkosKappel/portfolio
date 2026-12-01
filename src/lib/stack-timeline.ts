import type { Job } from "../content/types";

export type TimelineJob = {
  id: string;
  company: string;
  start: string;
  end?: string;
  /** Position and length on the axis, from 0 to 1. */
  offset: number;
  width: number;
  /** Technologies of the job's projects, the most used first. */
  stack: string[];
};

export type Timeline = {
  jobs: TimelineJob[];
  years: { year: number; offset: number }[];
  /** Technologies for the filter: used in the most jobs first, then in the most projects. */
  filter: string[];
};

const monthIndex = (isoMonth: string) => {
  const [year, month] = isoMonth.split("-").map(Number);
  return year * 12 + month - 1;
};

/** Lays the jobs out on one month axis that ends at `now` (an ISO month, e.g. "2026-12"). */
export function stackTimeline(jobs: Job[], now: string, filterSize = 12): Timeline {
  const first = Math.min(...jobs.map((job) => monthIndex(job.start)));
  const last = monthIndex(now) + 1;
  const span = last - first;
  const position = (month: number) => (month - first) / span;

  const jobCount = new Map<string, number>();
  const projectCount = new Map<string, number>();
  const timelineJobs = jobs.map((job) => {
    const counts = new Map<string, number>();
    for (const item of job.items) {
      for (const tech of item.stack) counts.set(tech, (counts.get(tech) ?? 0) + 1);
    }
    for (const [tech, count] of counts) {
      jobCount.set(tech, (jobCount.get(tech) ?? 0) + 1);
      projectCount.set(tech, (projectCount.get(tech) ?? 0) + count);
    }
    const start = monthIndex(job.start);
    const end = job.end ? monthIndex(job.end) + 1 : last;
    return {
      id: job.id,
      company: job.company,
      start: job.start,
      end: job.end,
      offset: position(start),
      width: (end - start) / span,
      stack: [...counts].sort((a, b) => b[1] - a[1]).map(([tech]) => tech),
    };
  });

  const years = [];
  for (let year = Math.ceil(first / 12); year * 12 < last; year++) {
    years.push({ year, offset: position(year * 12) });
  }

  const filter = [...jobCount.keys()]
    .sort(
      (a, b) =>
        (jobCount.get(b) ?? 0) - (jobCount.get(a) ?? 0) ||
        (projectCount.get(b) ?? 0) - (projectCount.get(a) ?? 0) ||
        a.localeCompare(b),
    )
    .slice(0, filterSize);

  return { jobs: timelineJobs, years, filter };
}
