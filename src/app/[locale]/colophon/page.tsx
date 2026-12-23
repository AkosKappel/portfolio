import {
  Accessibility,
  Bot,
  FlaskConical,
  Info,
  Layers,
  type LucideIcon,
  Network,
  Palette,
  Server,
} from "lucide-react";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AgentHarness, type AgentHarnessText } from "@/components/colophon/agent-harness";
import { SiteDiagram, type SiteDiagramText } from "@/components/colophon/site-diagram";
import { AnchorHeading } from "@/components/ui/anchor-heading";
import { EmailLink } from "@/components/ui/email-link";
import { Page, PageHeader } from "@/components/ui/page";
import { SectionNav } from "@/components/ui/section-nav";
import { site } from "@/content/site";
import type { Locale } from "@/i18n/routing";
import { assistantEnabled } from "@/lib/assistant";
import { alternates } from "@/lib/metadata";

type Section = { id: string; title: string; paragraphs: string[] };

/** Icons of the section links, by section id. */
const sectionIcons: Record<string, LucideIcon> = {
  stack: Layers,
  architecture: Network,
  design: Palette,
  quality: FlaskConical,
  agents: Bot,
  hosting: Server,
  accessibility: Accessibility,
};

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/colophon">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "colophon" });
  return {
    title: t("title"),
    description: t("description"),
    alternates: alternates(locale, "/colophon"),
  };
}

export default async function ColophonPage({ params }: PageProps<"/[locale]/colophon">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations("colophon");
  const tCommon = await getTranslations("common");
  const sections = t.raw("sections") as Section[];

  return (
    <Page>
      <PageHeader title={t("title")} lead={t("lead")} />
      <SectionNav
        label={t("title")}
        sections={sections.map((section) => ({
          ...section,
          Icon: sectionIcons[section.id] ?? Info,
        }))}
        className="-mt-2 mb-10"
      />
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
            <div className="mt-4 space-y-4 text-lg">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.id === "architecture" ? (
                <SiteDiagram text={t.raw("diagram") as SiteDiagramText} />
              ) : null}
              {section.id === "agents" ? (
                <AgentHarness text={t.raw("harness") as AgentHarnessText} />
              ) : null}
              {section.id === "hosting" && assistantEnabled ? <p>{t("assistantPrivacy")}</p> : null}
              {section.id === "accessibility" ? (
                <p>
                  <EmailLink className="link" />
                </p>
              ) : null}
            </div>
          </section>
        ))}
        <p className="text-lg">
          <a href={site.repository} target="_blank" rel="noopener noreferrer" className="link">
            {t("sourceCode")}
          </a>
        </p>
      </div>
    </Page>
  );
}
