import { describe, expect, it } from "vitest";
import activity from "../content/activity.json";
import {
  type ActivityData,
  addDays,
  calendarWeeks,
  categories,
  chartLanguages,
  commitHours,
  keepEarlier,
  languageYears,
  level,
  summarize,
  yearTotals,
} from "./activity";

const data: ActivityData = {
  generatedAt: "2026-10-16",
  sources: [
    { id: "github", label: "GitHub" },
    { id: "work", label: "Work" },
  ],
  days: {
    "2026-10-10": { github: { commits: 2 } },
    "2026-10-11": { github: { commits: 1 }, work: { commits: 3, reviews: 1 } },
    "2026-10-12": { work: { pullRequests: 1 } },
    "2026-10-14": { work: { commits: 8 } },
    "2026-10-15": { github: { issues: 1 } },
  },
  hours: {
    github: Array.from({ length: 7 }, (_, weekday) =>
      Array.from({ length: 24 }, (_, hour) => (weekday === 1 && hour === 10 ? 3 : 0)),
    ),
    work: Array.from({ length: 7 }, () =>
      Array.from({ length: 24 }, (_, hour) => (hour === 10 ? 1 : 0)),
    ),
  },
  languages: {
    github: { "2025": { TypeScript: 3, Go: 1 } },
    work: { "2025": { Kotlin: 4 }, "2026": { Kotlin: 1, TeX: 1 } },
  },
  lines: {
    github: { "2025": { TypeScript: [60, 20], Go: [20, 0] } },
    work: { "2025": { Kotlin: [100, 0] } },
  },
};

describe("calendarWeeks", () => {
  it("starts columns on Monday and blanks days outside the range", () => {
    // 2026-10-14 is a Wednesday.
    const weeks = calendarWeeks("2026-10-14", "2026-10-20");
    expect(weeks).toHaveLength(2);
    expect(weeks[0]).toEqual([
      null,
      null,
      "2026-10-14",
      "2026-10-15",
      "2026-10-16",
      "2026-10-17",
      "2026-10-18",
    ]);
    expect(weeks[1].slice(0, 3)).toEqual(["2026-10-19", "2026-10-20", null]);
  });
});

describe("summarize", () => {
  it("adds up the selected sources only", () => {
    const all = summarize(data, ["github", "work"], "2026-10-01", "2026-10-16");
    expect(all.total).toBe(17);
    expect(all.totals.get("2026-10-11")).toBe(5);
    expect(all.byCategory).toMatchObject({ commits: 14, reviews: 1, pullRequests: 1, issues: 1 });
    expect(all.bySource).toEqual({ github: 4, work: 13 });
    expect(all.busiest).toEqual({ date: "2026-10-14", count: 8 });

    expect(summarize(data, ["github"], "2026-10-01", "2026-10-16").total).toBe(4);
  });

  it("counts streaks, keeping today's streak alive before the first contribution", () => {
    const summary = summarize(data, ["github", "work"], "2026-10-01", "2026-10-16");
    expect(summary.longestStreak).toBe(3);
    expect(summary.currentStreak).toBe(2);
    expect(summary.activeDays).toBe(5);
  });

  it("ignores days outside the range", () => {
    expect(summarize(data, ["github", "work"], "2026-10-12", "2026-10-13").total).toBe(1);
  });

  it("limits everything but the type breakdown to one type", () => {
    const commits = summarize(data, ["github", "work"], "2026-10-01", "2026-10-16", "commits");
    expect(commits.total).toBe(14);
    expect(commits.activeDays).toBe(3);
    expect(commits.bySource).toEqual({ github: 3, work: 11 });
    expect(commits.longestStreak).toBe(2);
    expect(commits.byCategory).toMatchObject({ commits: 14, reviews: 1, issues: 1 });
  });
});

describe("yearTotals", () => {
  it("sums each year for the selected sources and type", () => {
    const withOldDay = { ...data, days: { ...data.days, "2025-03-01": { work: { commits: 2 } } } };
    expect(yearTotals(withOldDay, ["github", "work"], null)).toEqual(
      new Map([
        [2026, 17],
        [2025, 2],
      ]),
    );
    expect(yearTotals(withOldDay, ["github"], "commits")).toEqual(new Map([[2026, 3]]));
  });
});

describe("commitHours", () => {
  it("sums the grids of the selected sources", () => {
    expect(commitHours(data, ["github", "work"])[1][10]).toBe(4);
    expect(commitHours(data, ["work"])[6][10]).toBe(1);
    expect(
      commitHours(data, ["missing"])
        .flat()
        .every((count) => count === 0),
    ).toBe(true);
  });
});

describe("languageYears", () => {
  it("names the top languages and lists the rest under other", () => {
    const { languages, rows } = languageYears(data, ["github", "work"], "commits", 2);
    expect(languages).toEqual(["Kotlin", "TypeScript"]);
    expect(rows.map((row) => row.year)).toEqual(["2025", "2026"]);
    expect(rows[0]).toEqual({
      year: "2025",
      commits: 8,
      added: 180,
      removed: 20,
      shares: [0.5, 0.375],
      other: [{ language: "Go", share: 0.125 }],
    });
    expect(rows[1].shares).toEqual([0.5, 0]);
    expect(rows[1].other).toEqual([{ language: "TeX", share: 0.5 }]);
  });

  it("keeps names and order when a source filter hides a language", () => {
    expect(languageYears(data, ["work"], "commits", 2).languages).toEqual(["Kotlin", "TypeScript"]);
  });

  it("splits by lines changed and skips years without lines", () => {
    const { rows } = languageYears(data, ["github", "work"], "lines", 2);
    expect(rows.map((row) => row.year)).toEqual(["2025"]);
    expect(rows[0].shares).toEqual([0.5, 0.4]);
    expect(rows[0].other).toEqual([{ language: "Go", share: 0.1 }]);
  });

  it("gives a slot to a language that filled a year, ahead of a bigger total", () => {
    const sample: ActivityData = {
      ...data,
      sources: [{ id: "github", label: "GitHub" }],
      languages: { github: { "2020": { "C++": 1 }, "2026": { TypeScript: 50, JavaScript: 4 } } },
    };
    expect(chartLanguages(sample, 2)).toEqual(["TypeScript", "C++"]);
  });

  it("shows variants under one name", () => {
    const sample: ActivityData = {
      ...data,
      sources: [{ id: "github", label: "GitHub" }],
      languages: { github: { "2023": { Python: 1, "Jupyter Notebook": 3 } } },
    };
    expect(languageYears(sample, ["github"]).rows[0].shares).toEqual([1]);
  });
});

describe("level", () => {
  it("maps counts to shades by quartile", () => {
    expect(level(0, [1, 2, 5])).toBe(0);
    expect(level(1, [1, 2, 5])).toBe(1);
    expect(level(3, [1, 2, 5])).toBe(3);
    expect(level(50, [1, 2, 5])).toBe(4);
  });
});

describe("keepEarlier", () => {
  it("keeps what left GitLab's three years without losing fresh commits", () => {
    const days: ActivityData["days"] = {
      "2025-03-20": { work: { commits: 5 } },
      "2025-03-22": { work: { commits: 1 } },
    };
    const previous = {
      "2025-03-20": { work: { commits: 4, reviews: 2 }, github: { commits: 9 } },
      "2025-03-21": { work: { issues: 1 } },
      "2025-03-22": { work: { commits: 1, other: 7 } },
    };
    keepEarlier(days, previous, "work", "2025-03-21");
    expect(days).toEqual({
      "2025-03-20": { work: { commits: 5, reviews: 2 } },
      "2025-03-21": { work: { issues: 1 } },
      "2025-03-22": { work: { commits: 1 } },
    });
  });
});

describe("activity.json", () => {
  const { generatedAt, sources, days } = activity as ActivityData;
  const ids = new Set(sources.map((source) => source.id));

  it("only holds counts per known source and type", () => {
    for (const [date, day] of Object.entries(days)) {
      expect(date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(date <= addDays(generatedAt, 1)).toBe(true);
      for (const [id, counts] of Object.entries(day)) {
        expect(ids).toContain(id);
        for (const [category, count] of Object.entries(counts)) {
          expect(categories).toContain(category);
          expect(Number.isInteger(count) && count > 0).toBe(true);
        }
      }
    }
  });
});
