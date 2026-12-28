import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Blocks,
  Columns2,
  ExternalLink,
  FileText,
  Gauge,
  Globe,
  Images,
  Info,
  Lightbulb,
  ListChecks,
  MousePointerClick,
  Network,
  NotebookPen,
  RefreshCw,
  Scale,
  Sparkles,
  Wrench,
} from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CompareSlider } from "@/components/projects/compare-slider";
import { DemoStatus } from "@/components/projects/demo-status";
import {
  Architecture,
  Decisions,
  DetailList,
  DetailSection,
  Fact,
} from "@/components/projects/detail-sections";
import { Gallery } from "@/components/projects/gallery";
import { ProjectMedia, projectYears } from "@/components/projects/project-card";
import { Measurements, Modules } from "@/components/projects/work-sections";
import { ReadingProgress } from "@/components/ui/back-to-top";
import { GitHubIcon, GitLabIcon } from "@/components/ui/brand-icons";
import { JsonLd } from "@/components/ui/json-ld";
import { Page } from "@/components/ui/page";
import { SectionNav } from "@/components/ui/section-nav";
import { StackList, TechLink, TechLogo } from "@/components/ui/tech-badge";
import { getCaseStudy } from "@/content/case-studies";
import { allProjects, getProject } from "@/content/projects";
import { type Project, pick } from "@/content/types";
import { Link } from "@/i18n/navigation";
import { type Locale, routing } from "@/i18n/routing";
import { absoluteUrl, alternates } from "@/lib/metadata";
import { notes } from "@/lib/notes";
import { breadcrumbs, projectData } from "@/lib/structured-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    allProjects.map((project) => ({ locale, slug: project.slug })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/projects/[slug]">): Promise<Metadata> {
  const { locale, slug } = (await params) as { locale: Locale; slug: string };
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: pick(project.summary, locale),
    alternates: alternates(locale, `/projects/${project.slug}`),
  };
}

export default async function ProjectPage({ params }: PageProps<"/[locale]/projects/[slug]">) {
  const { locale, slug } = (await params) as { locale: Locale; slug: string };
  setRequestLocale(locale);
  const project = getProject(slug);
  if (!project) notFound();
  const tCommon = await getTranslations("common");
  const tNav = await getTranslations("nav");
  const t = await getTranslations("projects");
  const tWork = await getTranslations("experience");
  // Work projects also have a case study: the job, my part in it and its own sections.
  const work = getCaseStudy(project.slug);
  const projectNotes = notes.filter((note) => note.project === project.slug);

  // The sections below in page order; links appear only for those this project has.
  const sections = [
    { id: "about", title: t("about"), Icon: Info, shown: true },
    { id: "modules", title: tWork("modules"), Icon: Blocks, shown: work?.study.modules?.length },
    {
      id: "contributions",
      title: tWork("contributions"),
      Icon: ListChecks,
      shown: work?.study.contributions?.length,
    },
    { id: "decisions", title: t("decisions"), Icon: Scale, shown: project.decisions?.length },
    {
      id: "features",
      title: t("features"),
      Icon: MousePointerClick,
      shown: project.features?.length,
    },
    { id: "highlights", title: t("highlights"), Icon: Sparkles, shown: project.highlights?.length },
    { id: "technical", title: t("technical"), Icon: Wrench, shown: project.technical?.length },
    {
      id: "architecture",
      title: t("architecture"),
      Icon: Network,
      shown: project.architecture?.length,
    },
    { id: "measured", title: tWork("measured"), Icon: Gauge, shown: work?.study.measurements },
    { id: "lessons", title: t("lessons"), Icon: Lightbulb, shown: project.lessons?.length },
    { id: "changelog", title: t("changelog"), Icon: RefreshCw, shown: project.changelog?.length },
    { id: "notes", title: tNav("notes"), Icon: NotebookPen, shown: projectNotes.length },
    { id: "comparison", title: t("comparison"), Icon: Columns2, shown: project.comparison },
    { id: "gallery", title: t("gallery"), Icon: Images, shown: project.gallery?.length },
  ].filter((section) => section.shown);

  const index = allProjects.indexOf(project);
  const previous = allProjects[index - 1];
  const next = allProjects[index + 1];
  const RepoIcon = project.repoUrl?.includes("gitlab.com") ? GitLabIcon : GitHubIcon;

  return (
    <Page>
      <ReadingProgress />
      <JsonLd
        data={{
          "@graph": [
            projectData(project, locale, absoluteUrl(locale, `/projects/${project.slug}`)),
            breadcrumbs([
              { name: tNav("home"), url: absoluteUrl(locale, "/") },
              { name: tNav("projects"), url: absoluteUrl(locale, "/projects") },
              { name: project.title, url: absoluteUrl(locale, `/projects/${project.slug}`) },
            ]),
          ],
        }}
      />
      <div className="pt-10 print:hidden">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-muted hover:text-ink"
        >
          <ArrowLeft aria-hidden size={16} />
          {t("back")}
        </Link>
      </div>

      <article>
        <header className="grid gap-6 pt-8 pb-10 lg:grid-cols-[2fr_1fr] lg:items-end">
          <div>
            <h1 className="text-4xl font-semibold sm:text-6xl">{project.title}</h1>
            <p className="mt-5 max-w-2xl text-lg text-muted sm:text-xl">
              {pick(project.summary, locale)}
            </p>
            {work ? (
              <ul className="mt-5 flex flex-wrap gap-2 text-sm">
                {work.study.facts.map((fact) => (
                  <li
                    key={fact.en}
                    className="rounded-full bg-accent-soft px-3 py-1 font-medium text-ink"
                  >
                    {pick(fact, locale)}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end print:hidden">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="button-primary"
              >
                <ExternalLink aria-hidden size={18} />
                {tCommon("liveDemo")}
              </a>
            ) : null}
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="button-outline"
              >
                <RepoIcon className="size-4" />
                {tCommon("sourceCode")}
              </a>
            ) : null}
            {project.paperUrl ? (
              <a
                href={project.paperUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="button-outline"
              >
                <FileText aria-hidden size={18} />
                {tCommon("thesisRecord")}
              </a>
            ) : null}
            {project.websiteUrl ? (
              <a
                href={project.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="button-outline"
              >
                <Globe aria-hidden size={18} />
                {tCommon("officialWebsite")}
              </a>
            ) : null}
            {project.statusUrl ? (
              <a
                href={project.statusUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="button-outline"
              >
                <Activity aria-hidden size={18} />
                {tCommon("statusPage")}
              </a>
            ) : null}
            {project.liveUrl ? <DemoStatus slug={project.slug} /> : null}
            {project.selfHosted ? (
              <p className="flex w-full items-start gap-1.5 text-sm text-muted lg:justify-end">
                <Info aria-hidden size={16} className="mt-0.5 shrink-0" />
                {tCommon("selfHostedNote")}
              </p>
            ) : null}
          </div>
        </header>

        <SectionNav label={t("onThisPage")} sections={sections} className="-mt-2 mb-10" />

        {/* Cards keep their placeholder; a page without a screenshot goes straight to the text. */}
        {project.image ? (
          <ProjectMedia
            project={project}
            sizes="(min-width: 1152px) 1088px, 100vw"
            loading="preload"
            natural
          />
        ) : null}

        <div className="mt-12 grid gap-12 lg:grid-cols-[2fr_1fr]">
          <div className="grid max-w-2xl gap-12">
            <DetailSection id="about" title={t("about")} Icon={Info} anchor={tCommon("anchor")}>
              <div className="mt-4 space-y-4 text-lg">
                {project.description.map((paragraph) => (
                  <p key={paragraph.en}>{pick(paragraph, locale)}</p>
                ))}
              </div>
            </DetailSection>
            <Modules modules={work?.study.modules} locale={locale} anchor={tCommon("anchor")} />
            <DetailList
              id="contributions"
              title={tWork("contributions")}
              items={work?.study.contributions}
              locale={locale}
              Icon={ListChecks}
              anchor={tCommon("anchor")}
            />
            <Decisions
              title={t("decisions")}
              items={project.decisions}
              locale={locale}
              anchor={tCommon("anchor")}
            />
            <DetailList
              id="features"
              title={t("features")}
              items={project.features}
              locale={locale}
              Icon={MousePointerClick}
              anchor={tCommon("anchor")}
            />
            <DetailList
              id="highlights"
              title={t("highlights")}
              items={project.highlights}
              locale={locale}
              Icon={Sparkles}
              anchor={tCommon("anchor")}
            />
            <DetailList
              id="technical"
              title={t("technical")}
              items={project.technical}
              locale={locale}
              Icon={Wrench}
              anchor={tCommon("anchor")}
            />
            <Architecture
              title={t("architecture")}
              nodes={project.architecture}
              locale={locale}
              anchor={tCommon("anchor")}
            />
            <Measurements
              measurements={work?.study.measurements}
              locale={locale}
              anchor={tCommon("anchor")}
            />
            <DetailList
              id="lessons"
              title={t("lessons")}
              items={project.lessons}
              locale={locale}
              Icon={Lightbulb}
              anchor={tCommon("anchor")}
            />
            <DetailList
              id="changelog"
              title={t("changelog")}
              items={project.changelog}
              locale={locale}
              Icon={RefreshCw}
              anchor={tCommon("anchor")}
            />
            {projectNotes.length ? (
              <DetailSection
                id="notes"
                title={tNav("notes")}
                Icon={NotebookPen}
                anchor={tCommon("anchor")}
              >
                <ul className="mt-4 grid gap-4">
                  {projectNotes.map((note) => (
                    <li key={note.slug} lang="en">
                      <Link
                        href={`/notes/${note.slug}`}
                        className="hover-lift block rounded-xl border border-line bg-surface p-5"
                      >
                        <span className="block font-display text-xl font-semibold">
                          {note.title}
                        </span>
                        <span className="mt-2 block text-muted">{note.summary}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </DetailSection>
            ) : null}
          </div>
          <dl className="grid content-start gap-5 border-t border-line pt-5 lg:sticky lg:top-36 lg:self-start lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <Fact label={t("when")}>{projectYears(project, tCommon("present"))}</Fact>
            <Fact label={t("type")}>{t(`kinds.${project.kind}`)}</Fact>
            {work ? <Fact label={tWork("company")}>{work.job.company}</Fact> : null}
            {project.role ? (
              <Fact label={work ? tWork("role") : t("role")}>{pick(project.role, locale)}</Fact>
            ) : null}
            {work?.item.team ? <Fact label={tWork("teamLabel")}>{work.item.team}</Fact> : null}
            {project.versions?.length ? (
              <Fact label={t("versions")}>
                <ul className="mt-1 space-y-1">
                  {project.versions.map((version) => {
                    const name = version.replace(/\s[\d.]+$/, "");
                    return (
                      <li key={version}>
                        <TechLink
                          name={name}
                          label={version}
                          className="inline-flex items-center gap-2 underline-offset-4 [&[href]]:hover:text-accent [&[href]]:hover:underline"
                        >
                          <TechLogo name={name} className="size-4" />
                          {version}
                        </TechLink>
                      </li>
                    );
                  })}
                </ul>
              </Fact>
            ) : null}
            <Fact label={t("stack")}>
              <StackList items={project.stack} className="mt-1" />
            </Fact>
          </dl>
        </div>
        {project.comparison ? (
          <DetailSection
            id="comparison"
            title={t("comparison")}
            Icon={Columns2}
            anchor={tCommon("anchor")}
            className="mt-16"
          >
            <CompareSlider
              before={{
                src: project.comparison.before.src,
                alt: pick(project.comparison.before.alt, locale),
                label: tWork("before"),
              }}
              after={{
                src: project.comparison.after.src,
                alt: pick(project.comparison.after.alt, locale),
                label: tWork("after"),
              }}
              label={t("compare")}
            />
            <ul className="mt-8 border-b border-line">
              {project.comparison.issues.map((issue) => (
                <li
                  key={issue.title.en}
                  className="grid gap-x-10 gap-y-4 border-t border-line py-6 md:grid-cols-[2fr_3fr_3fr]"
                >
                  <h3 className="text-xl font-semibold">{pick(issue.title, locale)}</h3>
                  <div>
                    <p className="text-sm font-medium text-muted">{t("problem")}</p>
                    <p className="mt-1">{pick(issue.problem, locale)}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-accent">{t("solution")}</p>
                    <p className="mt-1">{pick(issue.solution, locale)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </DetailSection>
        ) : null}
        {project.gallery?.length ? (
          <DetailSection
            id="gallery"
            title={t("gallery")}
            Icon={Images}
            anchor={tCommon("anchor")}
            className="mt-16"
          >
            <Gallery
              figures={project.gallery.map((figure) => ({
                ...figure,
                alt: pick(figure.alt, locale),
                caption: pick(figure.caption, locale),
              }))}
              labels={{
                close: t("lightbox.close"),
                previous: t("lightbox.previous"),
                next: t("lightbox.next"),
                zoomIn: t("lightbox.zoomIn"),
                zoomOut: t("lightbox.zoomOut"),
                original: t("lightbox.original"),
                all: t("lightbox.all"),
                counter: t.raw("lightbox.counter"),
              }}
            />
          </DetailSection>
        ) : null}
      </article>

      <nav
        aria-label={t("moreProjects")}
        className="mt-20 grid gap-4 border-t border-line pt-8 sm:grid-cols-2 print:hidden"
      >
        {previous ? (
          <PagerLink project={previous} label={t("previous")} />
        ) : (
          <span className="max-sm:hidden" />
        )}
        {next ? <PagerLink project={next} label={t("next")} isNext /> : null}
      </nav>
    </Page>
  );
}

/** The neighbouring project with its picture, which grows into the main one when followed. */
function PagerLink({
  project,
  label,
  isNext = false,
}: {
  project: Project;
  label: string;
  isNext?: boolean;
}) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`group flex items-center gap-4 ${isNext ? "sm:flex-row-reverse sm:text-right" : ""}`}
    >
      <div className="w-28 shrink-0 sm:w-36">
        <ProjectMedia project={project} sizes="9rem" />
      </div>
      <span className="min-w-0">
        <span className="inline-flex items-center gap-1 text-sm text-muted">
          {isNext ? null : <ArrowLeft aria-hidden size={14} />}
          {label}
          {isNext ? <ArrowRight aria-hidden size={14} /> : null}
        </span>
        <span className="block font-display text-xl font-semibold group-hover:text-accent sm:text-2xl">
          {project.title}
        </span>
      </span>
    </Link>
  );
}
