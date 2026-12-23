import type { MetadataRoute } from "next";
import { navigation, secondaryNavigation } from "@/content/navigation";
import { allProjects, projects } from "@/content/projects";
import { site } from "@/content/site";
import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { lastModified } from "@/lib/last-modified";
import { notePath, notes } from "@/lib/notes";

/** The content each page shows; pages not listed here get no `lastmod`. */
const sources: Record<string, string[]> = {
  "/": ["src/content/site.ts", "src/content/projects/index.ts"],
  "/projects": ["src/content/projects", "src/content/case-studies.ts"],
  "/experience": ["src/content/experience.ts"],
  "/skills": ["src/content/skills.ts"],
  "/education": ["src/content/education.ts"],
  "/activity": ["src/content/activity.json"],
  "/about": ["src/content/site.ts"],
  "/cv": ["src/content/cv.ts"],
  "/cv/pdf": ["public/CV_*.pdf"],
  "/notes": ["src/content/notes"],
};

// Personal projects have a file named after the slug; work projects share the case studies file.
function projectSource(slug: string) {
  return projects.some((project) => project.slug === slug)
    ? `src/content/projects/${slug}.ts`
    : "src/content/case-studies.ts";
}

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "/",
    ...[...navigation, ...secondaryNavigation].map((item) => item.href),
    "/cv/pdf",
  ].map((href) => ({ href, files: sources[href] ?? [] }));
  const projects = allProjects.map((project) => ({
    href: `/projects/${project.slug}`,
    files: [projectSource(project.slug)],
  }));
  const url = (locale: (typeof routing.locales)[number], href: string) =>
    new URL(getPathname({ locale, href }), site.url).toString();

  // Search engines want an entry per language version, each listing all of them.
  const translated = [...pages, ...projects].flatMap(({ href, files }) => {
    const shared = {
      lastModified: files.length ? lastModified(...files) : undefined,
      alternates: {
        languages: Object.fromEntries(routing.locales.map((locale) => [locale, url(locale, href)])),
      },
    };
    return routing.locales.map((locale) => ({ url: url(locale, href), ...shared }));
  });
  // Notes are in English only; their other language versions point here as canonical.
  const noteEntries = notes.map((note) => ({
    url: url(routing.defaultLocale, `/notes/${note.slug}`),
    lastModified: lastModified(notePath(note.slug)) ?? new Date(`${note.date}T00:00:00Z`),
  }));
  return [...translated, ...noteEntries];
}
