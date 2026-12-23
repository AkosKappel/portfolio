import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { createTranslator } from "next-intl";
import { describe, expect, it } from "vitest";
import cs from "../../messages/cs.json";
import de from "../../messages/de.json";
import en from "../../messages/en.json";
import hu from "../../messages/hu.json";
import sk from "../../messages/sk.json";
import { routing } from "../i18n/routing";
import { formatMonth, monthsBetween, yearRange } from "../lib/format";
import { techIcon, techUrl } from "../lib/tech-icons";
import { caseStudies, getCaseStudy } from "./case-studies";
import { cv } from "./cv";
import { experienceYears, jobs } from "./experience";
import { allProjects, projects } from "./projects";
import { site } from "./site";
import { skillGroups, skillLevelOf } from "./skills";

const publicDir = join(__dirname, "../../public");

function keys(value: object, prefix = ""): string[] {
  return Object.entries(value).flatMap(([key, child]) =>
    typeof child === "object" && child !== null
      ? keys(child, `${prefix}${key}.`)
      : [`${prefix}${key}`],
  );
}

describe("projects", () => {
  it("have unique, URL-safe slugs", () => {
    const slugs = projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("point to images that exist", () => {
    for (const project of projects) {
      const { before, after } = project.comparison ?? {};
      for (const image of [project.image, before, after, ...(project.gallery ?? [])]) {
        if (image) expect(existsSync(join(publicDir, image.src)), image.src).toBe(true);
      }
      for (const figure of project.gallery ?? []) {
        if (figure.video)
          expect(existsSync(join(publicDir, figure.video)), figure.video).toBe(true);
      }
    }
  });

  it("do not repeat the main image in the comparison", () => {
    for (const { slug, comparison, image } of projects) {
      if (comparison) expect(comparison.after.src, slug).not.toBe(image?.src);
    }
  });

  it("use absolute https links", () => {
    for (const project of projects) {
      for (const url of [
        project.repoUrl,
        project.liveUrl,
        project.paperUrl,
        project.websiteUrl,
        project.statusUrl,
      ]) {
        if (url) expect(new URL(url).protocol, project.slug).toBe("https:");
      }
    }
  });

  it("have text in every language", () => {
    for (const project of projects) {
      const figures = (project.gallery ?? []).flatMap((figure) => [figure.alt, figure.caption]);
      for (const text of [
        project.summary,
        ...project.description,
        ...(project.highlights ?? []),
        ...figures,
        ...(project.comparison
          ? [
              project.comparison.before.alt,
              project.comparison.after.alt,
              ...project.comparison.issues.flatMap(({ title, problem, solution }) => [
                title,
                problem,
                solution,
              ]),
            ]
          : []),
      ]) {
        for (const locale of routing.locales) expect(text[locale], project.slug).toBeTruthy();
      }
    }
  });
});

describe("cv", () => {
  it("lists every page image the build script rendered", () => {
    const rendered = readdirSync(join(publicDir, "images/cv")).map((file) => `/images/cv/${file}`);
    const listed = site.cv.flatMap((cv) => cv.pages);
    expect(listed.toSorted()).toEqual(rendered.toSorted());
    for (const cv of site.cv) expect(existsSync(join(publicDir, cv.href)), cv.href).toBe(true);
  });
});

describe("experience", () => {
  it("is listed newest first with valid months", () => {
    const starts = jobs.map((job) => job.start);
    expect([...starts].sort().reverse()).toEqual(starts);
    for (const job of jobs) {
      expect(job.start).toMatch(/^\d{4}-(0[1-9]|1[0-2])$/);
      if (job.end) expect(job.end >= job.start).toBe(true);
    }
  });

  // Fails once a year passes, as a reminder to raise the "N+ years" in the intro and the CV.
  it("matches the years of experience in the intro and the CV", () => {
    const years = experienceYears();
    expect(site.intro.en).toContain(`${years}+ years`);
    expect(cv.profile.en).toContain(`${years}+ years`);
  });

  it("counts a year of experience only once it is complete", () => {
    const firstStart = jobs.at(-1)?.start ?? "";
    const [year, month] = firstStart.split("-").map(Number);
    const anniversary = new Date(Date.UTC(year + 1, month - 1, 15));
    const monthBefore = new Date(Date.UTC(year + 1, month - 2, 15));
    expect(experienceYears(monthBefore)).toBe(0);
    expect(experienceYears(anniversary)).toBe(1);
  });
});

describe("case studies", () => {
  it("each describe one work project", () => {
    const ids = caseStudies.map((study) => study.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(getCaseStudy(id), id).toBeDefined();
  });

  it("have text in every language", () => {
    for (const study of caseStudies) {
      const texts = [
        study.summary,
        ...study.description,
        ...study.facts,
        ...study.contributions,
        ...(study.modules ?? []).map((module) => module.name),
        ...(study.architecture ?? []).flatMap((node) => [node.name, node.detail]),
        ...study.decisions.flatMap((decision) => [decision.title, decision.text]),
        ...(study.lessons ?? []),
        ...(study.measurements ? [study.measurements.lead, study.measurements.note] : []),
        ...(study.measurements?.steps.flatMap((step) => [
          step.title,
          step.text,
          ...step.rows.map((row) => row.label),
        ]) ?? []),
        ...(study.gallery ?? []).flatMap((figure) => [figure.alt, figure.caption]),
      ];
      for (const text of texts) {
        for (const locale of routing.locales) expect(text[locale], study.id).toBeTruthy();
      }
    }
  });
});

describe("messages", () => {
  it("have the same keys in every language", () => {
    for (const messages of [sk, de, cs, hu]) expect(keys(messages).sort()).toEqual(keys(en).sort());
  });

  // The stat labels sit under their number and read as one phrase with it.
  it.each([
    [
      "en",
      en,
      ["Year of experience", "Years of experience", "Years of experience", "Projects on this site"],
    ],
    ["sk", sk, ["Rok praxe", "Roky praxe", "Rokov praxe", "Projektov na tomto webe"]],
    [
      "de",
      de,
      [
        "Jahr Berufserfahrung",
        "Jahre Berufserfahrung",
        "Jahre Berufserfahrung",
        "Projekte auf dieser Website",
      ],
    ],
    ["cs", cs, ["Rok praxe", "Roky praxe", "Let praxe", "Projektů na tomto webu"]],
    [
      "hu",
      hu,
      [
        "Év szakmai tapasztalat",
        "Év szakmai tapasztalat",
        "Év szakmai tapasztalat",
        "Projekt ezen az oldalon",
      ],
    ],
  ] as const)(
    "give the stat labels the plural form of their number in %s",
    (locale, messages, expected) => {
      const t = createTranslator({ locale, messages, namespace: "home.stats" });
      expect([1, 3, 5].map((count) => t("years", { count }))).toEqual(expected.slice(0, 3));
      expect(t("projects", { count: 28 })).toBe(expected[3]);
    },
  );
});

describe("skills", () => {
  it("are unique", () => {
    const skills = skillGroups.flatMap((group) => group.skills);
    expect(new Set(skills).size).toBe(skills.length);
  });

  it("give levels only to listed skills", () => {
    const skills = new Set(skillGroups.flatMap((group) => group.skills));
    for (const skill of Object.keys(skillLevelOf)) expect(skills, skill).toContain(skill);
  });

  it("have a logo for every skill, stack item and version", () => {
    const names = [
      ...skillGroups.flatMap((group) => group.skills),
      ...allProjects.flatMap((project) => [
        ...project.stack,
        ...(project.versions ?? []).map((version) => version.replace(/\s[\d.]+$/, "")),
      ]),
    ];
    // Recharts has only a wordmark, which is unreadable at this size.
    expect([...new Set(names.filter((name) => !techIcon(name)))]).toEqual(["Recharts"]);
  });

  it("link every skill, stack item and version to its official site", () => {
    const names = [
      ...skillGroups.flatMap((group) => group.skills),
      ...projects.flatMap((project) => [
        ...project.stack,
        ...(project.versions ?? []).map((version) => version.replace(/\s[\d.]+$/, "")),
      ]),
      ...jobs.flatMap((job) => job.items.flatMap((item) => item.stack ?? [])),
    ];
    expect(names.filter((name) => !techUrl(name))).toEqual([]);
  });
});

describe("format", () => {
  it("formats months and ranges", () => {
    expect(formatMonth("2024-06", "en")).toBe("Jun 2024");
    expect(formatMonth("2024-06", "sk")).toBe("jún 2024");
    expect(formatMonth("2024-06", "cs")).toBe("červen 2024");
    expect(formatMonth("2025-02", "sk", "genitive")).toBe("februára 2025");
    expect(formatMonth("2025-02", "cs", "genitive")).toBe("února 2025");
    expect(monthsBetween("2024-06", "2025-01")).toBe(8);
    expect(yearRange(2021, 2026)).toBe("2021 – 2026");
    expect(yearRange(2024)).toBe("2024");
  });
});
