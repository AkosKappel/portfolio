import { Coffee, Mail, MapPin } from "lucide-react";
import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { GitHubIcon, GitLabIcon, LinkedInIcon } from "@/components/ui/brand-icons";
import { ContactForm } from "@/components/ui/contact-form";
import { CvMenu } from "@/components/ui/cv-menu";
import { CopyEmailButton, EmailLink } from "@/components/ui/email-link";
import { Page, PageHeader } from "@/components/ui/page";
import { site } from "@/content/site";
import { pick } from "@/content/types";
import type { Locale } from "@/i18n/routing";
import { alternates } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "contact" });
  return {
    title: t("title"),
    description: pick(site.availability, locale),
    alternates: alternates(locale, "/contact"),
  };
}

export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const tCommon = await getTranslations("common");
  const t = await getTranslations("contact");
  const messages = await getMessages();
  const profiles = [
    { href: site.links.linkedin, label: "LinkedIn", detail: t("linkedin"), Icon: LinkedInIcon },
    { href: site.links.github, label: "GitHub", detail: t("github"), Icon: GitHubIcon },
    { href: site.links.gitlab, label: "GitLab", detail: t("gitlab"), Icon: GitLabIcon },
  ];

  return (
    <Page>
      <PageHeader title={t("title")} lead={pick(site.availability, locale)} />
      <div className="grid gap-12 lg:grid-cols-[3fr_2fr] lg:gap-16">
        <section aria-labelledby="message" className="max-w-2xl">
          <h2 id="message" className="mb-6 text-2xl font-semibold">
            {t("form.title")}
          </h2>
          {/* Only this page needs these messages on the client. */}
          <NextIntlClientProvider messages={{ contact: messages.contact }}>
            <ContactForm />
          </NextIntlClientProvider>
        </section>
        <div className="grid content-start gap-12">
          <section aria-label={t("form.email")}>
            <EmailLink className="inline-flex items-center gap-3 font-display text-xl font-semibold break-all hover:text-accent sm:text-2xl">
              <Mail aria-hidden className="size-6 shrink-0" />
            </EmailLink>
            <div className="mt-6 flex flex-wrap gap-3">
              <CopyEmailButton label={tCommon("copyEmail")} copiedLabel={tCommon("copied")} />
              <CvMenu />
            </div>
            <p className="mt-10 inline-flex items-center gap-2 text-muted">
              <MapPin aria-hidden size={18} />
              {pick(site.location, locale)}
            </p>
          </section>
          <section aria-labelledby="profiles">
            <h2 id="profiles" className="text-2xl font-semibold">
              {t("profiles")}
            </h2>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {profiles.map(({ href, label, detail, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 py-4"
                  >
                    <Icon className="size-6 shrink-0" />
                    <span>
                      <span className="block font-medium group-hover:text-accent">{label}</span>
                      <span className="block text-sm text-muted">{detail}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 inline-flex items-center gap-2 text-sm text-muted">
              <Coffee aria-hidden size={16} className="shrink-0" />
              <span>
                {t.rich("coffee", {
                  link: (chunks) => (
                    <a
                      href={site.links.buyMeACoffee}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link"
                    >
                      {chunks}
                    </a>
                  ),
                })}
              </span>
            </p>
          </section>
        </div>
      </div>
    </Page>
  );
}
