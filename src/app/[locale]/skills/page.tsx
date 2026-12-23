import {
  AppWindow,
  Bot,
  Compass,
  Container,
  Database,
  ExternalLink,
  ListChecks,
  type LucideIcon,
  Route,
  Server,
  Smartphone,
  Wrench,
} from "lucide-react";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { workflowIcons } from "@/components/home/workflow-icons";
import { PrincipleCards } from "@/components/skills/principle-cards";
import { AnchorHeading } from "@/components/ui/anchor-heading";
import { Page, PageHeader } from "@/components/ui/page";
import { SectionNav } from "@/components/ui/section-nav";
import { TechLogo } from "@/components/ui/tech-badge";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { practices, principles, skillGroups, skillLevel, skillLevels } from "@/content/skills";
import { pick } from "@/content/types";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { alternates } from "@/lib/metadata";
import { techUrl } from "@/lib/tech-icons";
import { usesTech } from "@/lib/tech-match";

/** Icons of the skill groups in the section links, by group id. */
const groupIcons: Record<string, LucideIcon> = {
  frontend: AppWindow,
  backend: Server,
  mobile: Smartphone,
  data: Database,
  ai: Bot,
  devops: Container,
};

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/skills">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "skills" });
  return {
    title: t("title"),
    description: t("description"),
    alternates: alternates(locale, "/skills"),
  };
}

/** Projects whose stack lists the skill, e.g. "Phoenix" also counts "Phoenix LiveView". */
function projectCount(skill: string) {
  return projects.filter((project) => usesTech(project.stack, skill)).length;
}

export default async function SkillsPage({ params }: PageProps<"/[locale]/skills">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const tCommon = await getTranslations("common");
  const t = await getTranslations("skills");

  function renderSkill(skill: string) {
    const count = projectCount(skill);
    const content = (
      <>
        <TechLogo name={skill} className="size-[1.1rem]" />
        {skill}
      </>
    );
    const url = techUrl(skill);
    return (
      <li
        key={skill}
        className={`inline-flex items-center rounded-lg border border-line ${count ? "hover-lift bg-surface" : "bg-surface/60"}`}
      >
        {count ? (
          <Link
            href={{ pathname: "/projects", query: { q: skill } }}
            title={t("projectCount", { count })}
            className={`inline-flex items-center gap-2 py-1.5 pl-3 hover:text-accent ${url ? "pr-1" : "pr-3"}`}
          >
            {content}
            <span className="sr-only">({t("projectCount", { count })})</span>
          </Link>
        ) : (
          <span className={`inline-flex items-center gap-2 py-1.5 pl-3 ${url ? "pr-1" : "pr-3"}`}>
            {content}
          </span>
        )}
        {url ? (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={tCommon("techWebsite", { name: skill })}
            title={tCommon("techWebsite", { name: skill })}
            className="grid size-7 place-items-center rounded-md text-muted hover:text-accent"
          >
            <ExternalLink aria-hidden size={13} />
          </a>
        ) : null}
      </li>
    );
  }

  return (
    <Page>
      <PageHeader title={t("title")} lead={t("lead")} />
      <SectionNav
        label={t("title")}
        sections={[
          ...skillGroups.map((group) => ({
            id: group.id,
            title: pick(group.name, locale),
            Icon: groupIcons[group.id] ?? Wrench,
          })),
          { id: "workflow", title: t("workflow"), Icon: Route },
          { id: "practices", title: t("practices"), Icon: ListChecks },
          { id: "how-i-work", title: t("howIWork"), Icon: Compass },
        ]}
        className="-mt-4 mb-12"
      />
      <div className="grid gap-x-12 gap-y-14 md:grid-cols-2">
        {skillGroups.map((group) => (
          <section key={group.id} aria-labelledby={group.id} className="reveal">
            <AnchorHeading
              id={group.id}
              label={tCommon("anchor")}
              className="text-2xl font-semibold"
            >
              {pick(group.name, locale)}
            </AnchorHeading>
            <p className="mt-2 max-w-xl text-muted">{pick(group.description, locale)}</p>
            <div className="mt-5 grid gap-4">
              {skillLevels.map((level) => {
                const skills = group.skills.filter((skill) => skillLevel(skill) === level);
                if (skills.length === 0) return null;
                return (
                  <div key={level}>
                    <h3 className="mb-2 text-xs font-medium tracking-wide text-muted uppercase">
                      {t(`levels.${level}`)}
                    </h3>
                    <ul className="flex flex-wrap gap-2">
                      {skills.map((skill) => renderSkill(skill))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
      <section aria-labelledby="workflow" className="mt-16 border-t border-line pt-12">
        <AnchorHeading id="workflow" label={tCommon("anchor")} className="text-2xl font-semibold">
          {t("workflow")}
        </AnchorHeading>
        <p className="mt-2 text-muted">{t("workflowLead")}</p>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {site.workflow.map((step) => {
            const Icon = workflowIcons[step.id];
            return (
              <li key={step.id} className="reveal rounded-xl border border-line bg-surface p-5">
                <Icon aria-hidden size={22} className="text-accent" />
                <h3 className="mt-3 text-lg font-semibold">{pick(step.title, locale)}</h3>
                <p className="mt-1 text-sm text-muted">{pick(step.text, locale)}</p>
              </li>
            );
          })}
        </ol>
      </section>
      <section aria-labelledby="practices" className="mt-16 border-t border-line pt-12">
        <AnchorHeading id="practices" label={tCommon("anchor")} className="text-2xl font-semibold">
          {t("practices")}
        </AnchorHeading>
        <p className="mt-2 max-w-3xl text-muted">{t("practicesLead")}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {practices.map((practice) => (
            <li key={practice.en} className="rounded-lg border border-line bg-surface px-3 py-1.5">
              {pick(practice, locale)}
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="how-i-work" className="mt-16 border-t border-line pt-12">
        <AnchorHeading id="how-i-work" label={tCommon("anchor")} className="text-2xl font-semibold">
          {t("howIWork")}
        </AnchorHeading>
        <p className="mt-2 text-muted">{t("howIWorkLead")}</p>
        <PrincipleCards
          principles={principles.map((principle) => ({
            id: principle.id,
            title: pick(principle.title, locale),
            summary: pick(principle.summary, locale),
            text: pick(principle.text, locale),
          }))}
          labels={{ more: t("more"), close: t("close"), agentsLink: t("agentsLink") }}
        />
      </section>
    </Page>
  );
}
