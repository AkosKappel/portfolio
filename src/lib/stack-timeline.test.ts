import { describe, expect, it } from "vitest";
import type { Job, WorkItem } from "../content/types";
import { stackTimeline } from "./stack-timeline";

const item = (stack: string[]) => ({ stack }) as WorkItem;
const job = (id: string, start: string, end: string | undefined, stacks: string[][]) =>
  ({ id, company: id, start, end, items: stacks.map(item) }) as Job;

const jobs = [
  job("now", "2025-01", undefined, [["React", "Kotlin"], ["React"]]),
  job("before", "2024-01", "2024-12", [["React", "PHP"]]),
];

describe("stackTimeline", () => {
  const timeline = stackTimeline(jobs, "2025-12");

  it("places jobs on one month axis that ends now", () => {
    const [current, previous] = timeline.jobs;
    expect(previous).toMatchObject({ offset: 0, width: 0.5 });
    expect(current).toMatchObject({ offset: 0.5, width: 0.5 });
  });

  it("marks the start of each year", () => {
    expect(timeline.years).toEqual([
      { year: 2024, offset: 0 },
      { year: 2025, offset: 0.5 },
    ]);
  });

  it("orders a job's stack by how many of its projects used it", () => {
    expect(timeline.jobs[0].stack).toEqual(["React", "Kotlin"]);
  });

  it("offers the technologies used in the most jobs first", () => {
    expect(timeline.filter).toEqual(["React", "Kotlin", "PHP"]);
    expect(stackTimeline(jobs, "2025-12", 1).filter).toEqual(["React"]);
  });
});
