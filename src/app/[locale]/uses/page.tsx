import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AnchorHeading } from "@/components/ui/anchor-heading";
import { Page, PageHeader } from "@/components/ui/page";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { alternates } from "@/lib/metadata";

type Section = {
  id: string;
  title: string;
  items: { name: string; text: string }[];
  link?: { href: string; label: string };
};

export async function generateMetadata({ params }: PageProps<"/[locale]/uses">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "uses" });
  return {
    title: t("title"),
    description: t("description"),
    alternates: alternates(locale, "/uses"),
  };
}

export default async function UsesPage({ params }: PageProps<"/[locale]/uses">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations("uses");
  const tCommon = await getTranslations("common");
  const sections = t.raw("sections") as Section[];

  return (
    <Page>
      <PageHeader title={t("title")} lead={t("lead")} />
      <div className="grid max-w-3xl gap-12">
        {sections.map((section) => (
          <section key={section.id} aria-labelledby={section.id}>
            <AnchorHeading
              id={section.id}
              label={tCommon("anchor")}
              className="text-2xl font-semibold"
            >
              {section.title}
            </AnchorHeading>
            <dl className="mt-4 space-y-4 text-lg">
              {section.items.map((item) => (
                <div key={item.name}>
                  <dt className="font-semibold">{item.name}</dt>
                  <dd className="text-muted">{item.text}</dd>
                </div>
              ))}
            </dl>
            {section.link ? (
              <p className="mt-4 text-lg">
                <Link href={section.link.href} className="link">
                  {section.link.label}
                </Link>
              </p>
            ) : null}
          </section>
        ))}
      </div>
    </Page>
  );
}
