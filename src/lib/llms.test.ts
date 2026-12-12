import { describe, expect, it } from "vitest";
import { caseStudies } from "../content/case-studies";
import { jobs } from "../content/experience";
import { projects } from "../content/projects";
import { site } from "../content/site";
import {
  buildCaseStudyMarkdown,
  buildLlmsFullTxt,
  buildLlmsTxt,
  buildProjectMarkdown,
} from "./llms";

describe("llms.txt", () => {
  it("links the Markdown version of every project", () => {
    const index = buildLlmsTxt();
    for (const project of projects) expect(index).toContain(`/projects/${project.slug}.md)`);
  });

  it("links the Markdown version of every work case study", () => {
    const index = buildLlmsTxt();
    for (const study of caseStudies) expect(index).toContain(`/experience/${study.id}.md)`);
  });
});

describe("Markdown pages", () => {
  const pages = [
    ...projects.map((project) => buildProjectMarkdown(project)),
    ...caseStudies.map((study) => buildCaseStudyMarkdown(study.id) ?? ""),
  ];

  it("carry the case study parts that llms-full.txt leaves out", () => {
    for (const project of projects) {
      const markdown = buildProjectMarkdown(project);
      expect(markdown).toContain(`# ${project.title}\n`);
      for (const decision of project.decisions ?? []) expect(markdown).toContain(decision.text.en);
      for (const lesson of project.lessons ?? []) expect(markdown).toContain(lesson.en);
    }
    for (const study of caseStudies) {
      const markdown = buildCaseStudyMarkdown(study.id);
      for (const decision of study.decisions) expect(markdown).toContain(decision.text.en);
      for (const contribution of study.contributions) expect(markdown).toContain(contribution.en);
    }
  });

  it("have no empty values or contact details", () => {
    for (const markdown of pages) {
      expect(markdown).not.toMatch(/undefined|\[object Object\]|^- (false|0)$/m);
      expect(markdown).not.toContain(site.email);
      expect(markdown).not.toContain(site.phone);
    }
  });

  it("returns nothing for an unknown case study", () => {
    expect(buildCaseStudyMarkdown("missing")).toBeUndefined();
  });
});

describe("llms-full.txt", () => {
  const full = buildLlmsFullTxt();

  // The portfolio assistant answers most questions from a few picked pages, but recruiter mode
  // sends the whole file. Past about 28,000 characters with the prompt, that skips Groq for
  // Workers AI, whose daily quota shrinks with every token; past this cap, load single pages
  // with tools instead (see the assistant's docs/ARCHITECTURE.md).
  it("stays within the assistant's token budget", () => {
    expect(full.length).toBeLessThanOrEqual(40_000);
  });

  it("covers every job and project", () => {
    for (const job of jobs) expect(full).toContain(job.company);
    for (const project of projects) expect(full).toContain(`### ${project.title} (`);
  });

  it("has no doubled periods", () => {
    expect(full).not.toContain("..");
  });

  it("leaves out the e-mail address and phone number", () => {
    expect(full).not.toContain(site.email);
    expect(full).not.toContain(site.phone);
  });
});
