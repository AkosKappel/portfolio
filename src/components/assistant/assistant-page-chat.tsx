"use client";

import { Sparkles } from "lucide-react";
import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";

/** Server-rendered stand-in with the page heading, shown until the chat code has loaded. */
function Placeholder() {
  const t = useTranslations("assistant");
  return (
    <section data-chat-page className="flex h-[calc(100dvh-4rem-1px)] flex-col bg-surface/60">
      <header className="flex items-start gap-3 border-b border-line px-[max(1rem,calc((100%-48rem)/2))] py-3">
        <Sparkles aria-hidden size={24} className="mt-0.5 shrink-0 text-accent" />
        <div>
          <h1 className="text-xl font-semibold">{t("title")}</h1>
          <p className="text-sm text-muted">{t("subtitle")}</p>
        </div>
      </header>
    </section>
  );
}

// The conversation lives in sessionStorage, which the server cannot read, so the chat renders in
// the browser only.
const AssistantPanel = dynamic(() => import("./assistant-panel"), {
  ssr: false,
  loading: Placeholder,
});

export function AssistantPageChat() {
  return <AssistantPanel id="assistant-chat" variant="page" />;
}
