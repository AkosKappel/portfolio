import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AssistantPageChat } from "@/components/assistant/assistant-page-chat";
import { Page, PageHeader } from "@/components/ui/page";
import type { Locale } from "@/i18n/routing";
import { assistantEnabled } from "@/lib/assistant";
import { alternates } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[locale]/chat">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "chatPage" });
  return {
    title: t("title"),
    description: t("description"),
    alternates: alternates(locale, "/chat"),
  };
}

export default async function ChatPage({ params }: PageProps<"/[locale]/chat">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  if (assistantEnabled) return <AssistantPageChat />;

  const t = await getTranslations("chatPage");
  return (
    <Page>
      <PageHeader title={t("title")} lead={t("off")} />
    </Page>
  );
}
