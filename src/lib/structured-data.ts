// Relative imports keep this module loadable in Vitest, which has no "@" alias.
import { degrees, university } from "../content/education";
import { jobs } from "../content/experience";
import { site } from "../content/site";
import { skillGroups } from "../content/skills";
import { type Project, pick } from "../content/types";
import type { Locale } from "../i18n/routing";

/** One id for the person, so every page and project points to the same entity. */
export const personId = new URL("/#person", site.url).toString();
const currentJob = jobs.find((job) => !job.end);
const { status: _statusPage, ...profiles } = site.links;

const alumniOf = { "@type": "CollegeOrUniversity", name: university.name.en };

export const person = {
  "@type": "Person",
  "@id": personId,
  name: site.name,
  // People often type the name without the accent.
  alternateName: site.name.normalize("NFD").replace(/\p{M}/gu, ""),
  honorificPrefix: site.title,
  description: site.intro.en,
  jobTitle: site.headline,
  url: site.url,
  image: new URL("/images/profile.webp", site.url).toString(),
  address: { "@type": "PostalAddress", addressLocality: "Bratislava", addressCountry: "SK" },
  ...(currentJob ? { worksFor: { "@type": "Organization", name: currentJob.company } } : {}),
  alumniOf,
  hasCredential: degrees.map((degree) => ({
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "degree",
    name: `${degree.degree.en}, ${degree.field.en}`,
    dateCreated: String(degree.end),
    recognizedBy: alumniOf,
  })),
  knowsAbout: [...new Set(skillGroups.flatMap((group) => group.skills))],
  knowsLanguage: site.languages.map((language) => language.name.en),
  // Profiles of the same person; the uptime status page is not one.
  sameAs: Object.values(profiles),
};

/** Every job as a role of the same person (schema.org's Role pattern); past roles have an end date. */
export const workHistory = {
  "@type": "Person",
  "@id": personId,
  name: site.name,
  worksFor: jobs.map((job) => ({
    "@type": "EmployeeRole",
    roleName: job.role,
    startDate: job.start,
    ...(job.end ? { endDate: job.end } : {}),
    worksFor: { "@type": "Organization", name: job.company },
  })),
};

/** Code with a public repository is `SoftwareSourceCode`, anything else a `CreativeWork`. */
export function projectData(project: Project, locale: Locale, url: string) {
  return {
    "@type": project.repoUrl ? "SoftwareSourceCode" : "CreativeWork",
    name: project.title,
    description: pick(project.summary, locale),
    url,
    author: { "@type": "Person", "@id": personId, name: site.name, url: site.url },
    dateCreated: String(project.year),
    ...(project.until ? { dateModified: String(project.until) } : {}),
    keywords: project.stack.join(", "),
    ...(project.image ? { image: new URL(project.image.src, site.url).toString() } : {}),
    ...(project.repoUrl ? { codeRepository: project.repoUrl } : {}),
    ...(project.liveUrl ? { sameAs: project.liveUrl } : {}),
  };
}

/** A note as a technical article by the same person. */
export function noteData(
  note: { title: string; summary: string; date: string; tags: string[] },
  url: string,
  modified?: Date,
) {
  return {
    "@type": "TechArticle",
    headline: note.title,
    description: note.summary,
    url,
    mainEntityOfPage: url,
    inLanguage: "en",
    datePublished: note.date,
    ...(modified ? { dateModified: modified.toISOString().slice(0, 10) } : {}),
    keywords: note.tags.join(", "),
    author: { "@type": "Person", "@id": personId, name: site.name, url: site.url },
  };
}

export function breadcrumbs(items: { name: string; url: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
