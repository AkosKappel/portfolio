import { Briefcase, CalendarCheck, FolderGit2, Layers, Sparkles, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Link } from "@/i18n/navigation";
import { dismissNotice, noticeDismissed } from "./chat-storage";

/** A question to click: the starter suggestions in the floating chat and the follow-ups. */
export const chipButton =
  "rounded-full border border-line bg-paper px-3 py-1.5 text-left text-sm hover:border-ink/40";

// In the order of the topics in the messages: work, projects, stack, availability.
const TOPIC_ICONS = [Briefcase, FolderGit2, Layers, CalendarCheck];

/**
 * What an empty chat shows: the privacy notice until it is dismissed, then starter questions.
 * The floating chat lists a few; the /chat page groups more by topic and says what the chat knows.
 */
export function ChatStart({
  page,
  onAsk,
  onNavigate,
}: {
  page: boolean;
  onAsk: (question: string) => void;
  onNavigate: () => void;
}) {
  const t = useTranslations("assistant");
  const [showNotice, setShowNotice] = useState(() => !noticeDismissed());
  const suggestions = t.raw("suggestions") as string[];
  const topics = t.raw("topics") as { title: string; questions: string[] }[];

  return (
    <li className="grid gap-3">
      {showNotice ? (
        <div className="flex items-start gap-2 rounded-lg bg-accent-soft/50 p-3">
          <p className="text-sm text-muted">
            {t("notice")}{" "}
            <Link href="/assistant" onClick={onNavigate} className="link">
              {t("howItWorks")}
            </Link>
          </p>
          <button
            type="button"
            onClick={() => {
              setShowNotice(false);
              dismissNotice();
            }}
            aria-label={t("dismissNotice")}
            title={t("dismissNotice")}
            className="grid size-6 shrink-0 place-items-center rounded-full text-muted hover:bg-accent-soft hover:text-ink"
          >
            <X aria-hidden size={14} />
          </button>
        </div>
      ) : null}
      {page ? (
        <>
          <p className="text-muted">{t("scope")}</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {topics.map((topic, topicIndex) => {
              const Icon = TOPIC_ICONS[topicIndex] ?? Sparkles;
              return (
                <section key={topic.title} className="rounded-xl border border-line bg-paper p-4">
                  <h2 className="flex items-center gap-2 font-semibold">
                    <Icon aria-hidden size={18} className="text-accent" />
                    {topic.title}
                  </h2>
                  <ul className="mt-3 grid gap-2">
                    {topic.questions.map((question) => (
                      <li key={question}>
                        <button
                          type="button"
                          onClick={() => onAsk(question)}
                          className="w-full rounded-lg border border-line bg-surface px-3 py-2 text-left text-sm transition-colors hover:border-accent"
                        >
                          {question}
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
        </>
      ) : (
        <>
          <p className="text-sm font-medium">{t("suggestionsLabel")}</p>
          <ul className="flex flex-wrap gap-2">
            {suggestions.map((suggestion) => (
              <li key={suggestion}>
                <button type="button" onClick={() => onAsk(suggestion)} className={chipButton}>
                  {suggestion}
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </li>
  );
}
