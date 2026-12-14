import { Rss } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Page, PageHeader } from "@/components/ui/page";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { alternates } from "@/lib/metadata";
import { feed, formatNoteDate, notes } from "@/lib/notes";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/notes">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "notes" });
  return {
    title: t("title"),
    description: t("description"),
    alternates: { ...alternates(locale, "/notes"), types: feed },
  };
}

export default async function NotesPage({ params }: PageProps<"/[locale]/notes">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations("notes");

  return (
    <Page>
      <PageHeader
        title={t("title")}
        lead={
          <>
            <p>{t("description")}</p>
            {locale === "en" ? null : <p className="mt-2 text-base">{t("englishOnly")}</p>}
          </>
        }
      />
      <a href="/notes/rss.xml" className="link -mt-4 mb-10 inline-flex items-center gap-1.5">
        <Rss aria-hidden size={16} />
        {t("rss")}
      </a>
      {notes.length === 0 ? <p className="text-muted">{t("empty")}</p> : null}
      <ul className="grid max-w-3xl gap-10">
        {notes.map((note) => (
          <li key={note.slug}>
            <article lang="en">
              <h2 className="text-2xl font-semibold">
                <Link href={`/notes/${note.slug}`} className="link">
                  {note.title}
                </Link>
              </h2>
              <p className="mt-1 text-sm text-muted">
                <time dateTime={note.date}>{formatNoteDate(note.date)}</time>
                {note.draft ? <span lang={locale}> · {t("draft")}</span> : null}
              </p>
              <p className="mt-3 text-lg">{note.summary}</p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {note.tags.map((tag) => (
                  <li key={tag} className="tech-tag">
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ul>
    </Page>
  );
}
