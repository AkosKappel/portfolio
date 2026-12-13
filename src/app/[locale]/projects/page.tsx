import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { ProjectArchive } from "@/components/projects/project-archive";
import { Page, PageHeader } from "@/components/ui/page";
import { CardStack, logoRef } from "@/components/ui/tech-badge";
import { workSummaries } from "@/content/case-studies";
import { projects } from "@/content/projects";
import { toSummary } from "@/content/types";
import type { Locale } from "@/i18n/routing";
import { alternates } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/projects">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "projects" });
  return {
    title: t("title"),
    description: t("description"),
    alternates: alternates(locale, "/projects"),
  };
}

export default async function ProjectsPage({ params }: PageProps<"/[locale]/projects">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations("projects");
  const messages = await getMessages();
  const work = workSummaries(locale);
  const stacks = [
    ...projects.map((project) => [project.slug, project.stack] as const),
    ...work.map((project) => [project.slug, project.stack] as const),
  ];

  return (
    <Page>
      <PageHeader title={t("title")} lead={t("lead")} />
      {/* Only this page needs these messages on the client. */}
      <NextIntlClientProvider messages={{ projects: messages.projects }}>
        <ProjectArchive
          projects={[...projects.map(toSummary), ...work]}
          logos={Object.fromEntries(
            [...new Set(stacks.flatMap(([, stack]) => stack))].flatMap((name) => {
              const logo = logoRef(name);
              return logo ? [[name, logo]] : [];
            }),
          )}
          stacks={Object.fromEntries(
            stacks.map(([slug, stack]) => [slug, <CardStack key={slug} items={stack} />]),
          )}
        />
      </NextIntlClientProvider>
    </Page>
  );
}
