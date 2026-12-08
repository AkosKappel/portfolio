import type { MetadataRoute } from "next";
import { caseStudies } from "@/content/case-studies";
import { navigation, secondaryNavigation } from "@/content/navigation";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

export default function sitemap(): MetadataRoute.Sitemap {
  const hrefs = [
    "/",
    ...[...navigation, ...secondaryNavigation].map((item) => item.href),
    "/cv/pdf",
    ...projects.map((project) => `/projects/${project.slug}`),
    ...caseStudies.map((study) => `/experience/${study.id}`),
  ];
  const url = (locale: (typeof routing.locales)[number], href: string) =>
    new URL(getPathname({ locale, href }), site.url).toString();

  return hrefs.map((href) => ({
    url: url(routing.defaultLocale, href),
    alternates: {
      languages: Object.fromEntries(routing.locales.map((locale) => [locale, url(locale, href)])),
    },
  }));
}
