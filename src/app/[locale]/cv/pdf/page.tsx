import { Download, ExternalLink, FileText } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Page, PageHeader } from "@/components/ui/page";
import { PdfViewer } from "@/components/ui/pdf-viewer";
import { site } from "@/content/site";
import { pick } from "@/content/types";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { alternates } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/cv/pdf">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "cvPdf" });
  return {
    // The web version of the CV has the same title.
    title: `${t("title")} (PDF)`,
    description: t("description"),
    alternates: alternates(locale, "/cv/pdf"),
  };
}

export default async function CvPdfPage({ params }: PageProps<"/[locale]/cv/pdf">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations("cvPdf");
  const cv = site.cv.find((entry) => entry.locale === locale) ?? site.cv[0];

  return (
    <Page>
      <PageHeader title={t("title")} lead={`${site.headline} · ${pick(site.location, locale)}`} />
      <div className="flex flex-wrap gap-3">
        <a href={cv.href} download className="button-primary">
          <Download aria-hidden size={18} />
          {t("download")}
        </a>
        <a href={cv.href} className="button-outline">
          <ExternalLink aria-hidden size={18} />
          {t("open")}
        </a>
        <Link href="/cv" className="button-outline">
          <FileText aria-hidden size={18} />
          {t("webVersion")}
        </Link>
      </div>
      <div className="@container mt-8 max-w-4xl">
        <PdfViewer src={cv.href} title={t("viewer")}>
          <div className="grid gap-4">
            {cv.pages.map((src, index) => (
              <Image
                key={src}
                src={src}
                width={1241}
                height={1754}
                alt={t("pageAlt", { page: index + 1 })}
                sizes="(min-width: 960px) 896px, 100vw"
                loading={index === 0 ? "eager" : "lazy"}
                className="w-full rounded-xl border border-line shadow-sm"
              />
            ))}
          </div>
        </PdfViewer>
      </div>
    </Page>
  );
}
