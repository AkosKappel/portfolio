import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ReadingProgress } from "@/components/ui/back-to-top";
import { JsonLd } from "@/components/ui/json-ld";
import { Page } from "@/components/ui/page";
import { getProject } from "@/content/projects";
import { getPathname, Link } from "@/i18n/navigation";
import { type Locale, routing } from "@/i18n/routing";
import { lastModified } from "@/lib/last-modified";
import { absoluteUrl } from "@/lib/metadata";
import { feed, formatNoteDate, getNote, notePath, notes, renderNote } from "@/lib/notes";
import { breadcrumbs, noteData } from "@/lib/structured-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => notes.map((note) => ({ locale, slug: note.slug })));
}

// The notes are written in English only, so every language version points to the English page.
const englishPath = (slug: string) =>
  getPathname({ locale: routing.defaultLocale, href: `/notes/${slug}` });

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/notes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) return {};
  return {
    title: note.title,
    description: note.summary,
    alternates: { canonical: englishPath(slug), types: feed },
    openGraph: { type: "article", publishedTime: note.date, tags: note.tags },
  };
}

export default async function NotePage({ params }: PageProps<"/[locale]/notes/[slug]">) {
  const { locale, slug } = (await params) as { locale: Locale; slug: string };
  setRequestLocale(locale);
  const note = getNote(slug);
  if (!note) notFound();
  const t = await getTranslations("notes");
  const tNav = await getTranslations("nav");
  const tProjects = await getTranslations("projects");
  const project = note.project ? getProject(note.project) : undefined;
  const url = absoluteUrl(routing.defaultLocale, `/notes/${slug}`);

  return (
    <Page>
      <ReadingProgress />
      <JsonLd
        data={{
          "@graph": [
            noteData(note, url, lastModified(notePath(slug))),
            breadcrumbs([
              { name: tNav("home"), url: absoluteUrl(locale, "/") },
              { name: tNav("notes"), url: absoluteUrl(locale, "/notes") },
              { name: note.title, url },
            ]),
          ],
        }}
      />
      <div className="pt-10 print:hidden">
        <Link href="/notes" className="inline-flex items-center gap-1.5 text-muted hover:text-ink">
          <ArrowLeft aria-hidden size={16} />
          {t("allNotes")}
        </Link>
      </div>
      <article className="max-w-3xl pb-10">
        <header className="pt-8 pb-8">
          <h1 lang="en" className="text-4xl font-semibold sm:text-5xl">
            {note.title}
          </h1>
          <p lang="en" className="mt-5 text-lg text-muted sm:text-xl">
            {note.summary}
          </p>
          <p className="mt-4 text-sm text-muted">
            {t("published")} <time dateTime={note.date}>{formatNoteDate(note.date)}</time>
            {note.draft ? ` · ${t("draft")}` : null}
            {project ? (
              <>
                {" · "}
                {tProjects("columns.title")}:{" "}
                <Link href={`/projects/${project.slug}`} className="link">
                  {project.title}
                </Link>
              </>
            ) : null}
          </p>
        </header>
        <div
          lang="en"
          className="note-body"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: Markdown from this repository, with raw HTML escaped (src/lib/notes.ts)
          dangerouslySetInnerHTML={{ __html: renderNote(note) }}
        />
      </article>
    </Page>
  );
}
