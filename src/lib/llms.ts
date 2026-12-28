import en from "../../messages/en.json";
import { caseStudies, getCaseStudy, hasCaseStudy } from "../content/case-studies";
import { degrees, secondarySchool, university } from "../content/education";
import { jobs } from "../content/experience";
import { navigation, secondaryNavigation } from "../content/navigation";
import { projects } from "../content/projects";
import { site } from "../content/site";
import { practices, principles, skillGroups, skillLevel, skillLevels } from "../content/skills";
import type { Project, Text } from "../content/types";
import { formatMonth, yearRange } from "./format";
import { notes } from "./notes";

// English only: language models read it fine and answer in the visitor's language.
const t = (text: Text) => text.en;
const url = (path: string) => new URL(path, site.url).toString();
const projectUrl = (project: Project) => url(`/projects/${project.slug}`);

/** The Markdown version of a page sits at its URL plus ".md", as llmstxt.org suggests. */
export const markdownPath = (path: string) => `${path}.md`;

function header() {
  return `# ${site.name}

> ${site.headline} based in ${t(site.location)}. ${t(site.intro)}`;
}

/** The index of the site for language models, following https://llmstxt.org. */
export function buildLlmsTxt() {
  const pages = [{ href: "/", key: "home" } as const, ...navigation, ...secondaryNavigation];
  return `${header()}

The whole public profile (experience, education, skills and projects) as one Markdown file: ${url("/llms-full.txt")}

## Pages

${pages.map(({ href, key }) => `- [${en.nav[key]}](${url(href)})`).join("\n")}

## Work case studies

${jobs
  .flatMap((job) => job.items)
  .flatMap((item) => {
    const study = caseStudies.find((entry) => entry.id === item.id);
    return study
      ? [
          `- [${study.title ?? t(item.name)}](${url(markdownPath(`/projects/${item.id}`))}): ${t(study.summary)}`,
        ]
      : [];
  })
  .join("\n")}

${
  notes.length
    ? `## Notes

${notes.map((note) => `- [${note.title}](${url(markdownPath(`/notes/${note.slug}`))}): ${note.summary}`).join("\n")}

`
    : ""
}## Projects

${projects.map((project) => `- [${project.title}](${url(markdownPath(`/projects/${project.slug}`))}): ${t(project.summary)}`).join("\n")}
`;
}

const section = (heading: string, body: string | undefined) =>
  body ? `\n\n## ${heading}\n\n${body}` : "";
const list = (items: Text[] | undefined) =>
  items?.length ? items.map((item) => `- ${t(item)}`).join("\n") : undefined;
const paragraphs = (items: Text[]) => items.map(t).join("\n\n");
const chain = (steps: { name: Text; detail: Text }[] | undefined) =>
  steps?.length
    ? steps.map((step) => `- ${t(step.name)}: ${t(step.detail)}`).join("\n")
    : undefined;
const issues = (items: { title: Text; problem: Text; solution: Text }[] | undefined) =>
  items
    ?.map((i) => `### ${t(i.title)}\n\nProblem: ${t(i.problem)}\n\nSolution: ${t(i.solution)}`)
    .join("\n\n");
const decisions = (items: { title: Text; text: Text }[] | undefined) =>
  items?.length ? items.map((d) => `### ${t(d.title)}\n\n${t(d.text)}`).join("\n\n") : undefined;

/** A project page in full, for language models that need more than its line in llms-full.txt. */
export function buildProjectMarkdown(project: Project) {
  const facts = [
    `Page: ${projectUrl(project)}`,
    `When: ${yearRange(project.year, project.ongoing ? "now" : project.until)}, ${project.kind} project`,
    project.role && `Role: ${t(project.role)}`,
    `Stack: ${project.stack.join(", ")}`,
    project.versions?.length && `Versions: ${project.versions.join(", ")}`,
    project.liveUrl && `Live: ${project.liveUrl}`,
    project.repoUrl && `Code: ${project.repoUrl}`,
    project.paperUrl && `Paper: ${project.paperUrl}`,
    project.websiteUrl && `Website: ${project.websiteUrl}`,
    project.statusUrl && `Status page: ${project.statusUrl}`,
  ].filter(Boolean);

  return `# ${project.title}

> ${t(project.summary)}

${facts.map((fact) => `- ${fact}`).join("\n")}${section("About", paragraphs(project.description))}${section("Highlights", list(project.highlights))}${section("Features", list(project.features))}${section("Technical details", list(project.technical))}${section("Architecture", chain(project.architecture))}${section("Decisions", decisions(project.decisions))}${section("Lessons", list(project.lessons))}${section("Changelog", list(project.changelog))}${section("Before and after", issues(project.comparison?.issues))}
`;
}

/** A work case study in full: the job, my part in it, the decisions and what I learned. */
export function buildCaseStudyMarkdown(id: string) {
  const entry = getCaseStudy(id);
  if (!entry) return undefined;
  const { study, job, item } = entry;
  const dates = `${formatMonth(job.start, "en")} – ${job.end ? formatMonth(job.end, "en") : "present"}`;
  const facts = [
    `Page: ${url(`/projects/${id}`)}`,
    `Job: ${job.role}, ${job.company}, ${dates}`,
    `Role: ${t(item.role)}`,
    item.team && `Team size: ${item.team}`,
    `Stack: ${item.stack.join(", ")}`,
    ...study.facts.map(t),
  ].filter(Boolean);
  const modules = study.modules?.length
    ? study.modules.map((m) => `- ${t(m.name)}: ${en.experience.parts[m.part]}`).join("\n")
    : undefined;
  const measurements = study.measurements
    ? `${t(study.measurements.lead)}\n\n${study.measurements.steps
        .map(
          (step, i) =>
            `${i + 1}. ${t(step.title)} (${step.date}): ${t(step.text)}\n${step.rows
              .map(
                ({ label, ms, queries }) =>
                  `   - ${t(label)}: ${ms[0]} ms to ${ms[1]} ms, ${queries[0]} to ${queries[1]} database calls`,
              )
              .join("\n")}`,
        )
        .join("\n")}\n\n${t(study.measurements.note)}`
    : undefined;

  return `# ${study.title ?? t(item.name)}

> ${t(study.summary)}

${facts.map((fact) => `- ${fact}`).join("\n")}${section("Context", t(item.context))}${section("About", paragraphs(study.description))}${section("What I did", list(study.contributions))}${section("Modules and my part", modules)}${section("Architecture", chain(study.architecture))}${section("Optimized step by step", measurements)}${section("Decisions", decisions(study.decisions))}${section("Lessons", list(study.lessons))}
`;
}

/**
 * Everything a visitor can read on the site about me, in one file. The portfolio assistant
 * sends it with every question, so it stays short: summaries, not the full project pages.
 * The phone number and e-mail are left out on purpose: the site keeps the address out of its
 * bundles to slow down scrapers, and a plain-text file would undo that. Visitors get the
 * contact page instead.
 */
export function buildLlmsFullTxt() {
  const experience = jobs.map((job) => {
    const dates = `${formatMonth(job.start, "en")} – ${job.end ? formatMonth(job.end, "en") : "present"}`;
    const note = job.companyNote ? ` (${t(job.companyNote)})` : "";
    const items = job.items.map(
      (item) =>
        `#### ${t(item.name)}\n\n${t(item.context)}\n\nRole: ${t(item.role)}${item.team ? `. Team size: ${item.team}` : ""}.\n\n${item.highlights.map((h) => `- ${t(h)}`).join("\n")}\n\nStack: ${item.stack.join(", ")}${hasCaseStudy(item.id) ? `\n\nCase study: ${url(`/projects/${item.id}`)}` : ""}`,
    );
    return `### ${job.role}, ${job.company}${note}\n\n${dates}, ${t(job.location)}\n\n${t(job.summary)}\n\n${items.join("\n\n")}`;
  });

  const education = [
    ...degrees.map(
      (degree) =>
        `### ${t(degree.degree)}, ${t(degree.field)} (${degree.start} – ${degree.end})\n\n${t(university.name)}, ${t(university.faculty)}\n\n${t(degree.description)}\n\nThesis: ${t(degree.thesis.title)}`,
    ),
    `### ${t(secondarySchool.type)}, ${t(secondarySchool.name)}, ${secondarySchool.place} (${secondarySchool.start} – ${secondarySchool.end})`,
  ];

  const skills = skillGroups.map(
    (group) =>
      `### ${t(group.name)}\n\n${skillLevels
        .map(
          (level) => [level, group.skills.filter((skill) => skillLevel(skill) === level)] as const,
        )
        .filter(([, skills]) => skills.length > 0)
        .map(([level, skills]) => `${en.skills.levels[level]}: ${skills.join(", ")}`)
        .join("\n")}`,
  );

  const projectEntries = projects.map((project) => {
    const links = [
      `Page: ${projectUrl(project)}`,
      project.liveUrl && `Live: ${project.liveUrl}`,
      project.repoUrl && `Code: ${project.repoUrl}`,
    ].filter(Boolean);
    // Some roles already end with a period ("…, PhD.").
    const role = project.role ? ` Role: ${t(project.role).replace(/\.$/, "")}.` : "";
    return `### ${project.title} (${yearRange(project.year, project.ongoing ? "now" : project.until)}, ${project.kind})\n\n${t(project.summary)}${role}\n\nStack: ${project.stack.join(", ")}\n\n${links.join("\n")}`;
  });

  // "How I got here" retells the Experience and Education sections below, and the file has to
  // stay within the assistant's token budget.
  const about = site.about
    .filter((section) => section.id !== "how-i-got-here")
    .map((section) => `### ${t(section.title)}\n\n${section.paragraphs.map(t).join("\n\n")}`);

  return `${header()}

## Contact

- Contact form (the way to reach me): ${url("/contact")}
- GitHub: ${site.links.github}
- GitLab: ${site.links.gitlab}
- LinkedIn: ${site.links.linkedin}
- Availability: ${t(site.availability)}
- Work permit: ${en.home.euCitizen}
- Location: ${t(site.location)}, time zone ${t(site.timezone)}
- Languages: ${site.languages.map((l) => `${t(l.name)} (${t(l.level)}${"cefr" in l ? `, ${l.cefr}` : ""})`).join(", ")}

## About

${about.join("\n\n")}

## Experience

${experience.join("\n\n")}

## Education

${education.join("\n\n")}

## Skills

Main stack: ${site.stack.join(", ")}

How I work: ${principles.map((principle) => t(principle.title)).join(", ")}

Ways of working: ${practices.map(t).join(", ")}

${skills.join("\n\n")}

## Projects

${projectEntries.join("\n\n")}
`;
}
