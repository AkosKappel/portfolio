import { Trash2, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import type { Chat } from "@/lib/assistant";

/**
 * The previous chats beside the /chat page. On small screens it opens over the chat from a
 * button in the chat header.
 */
export function ChatHistory({
  id,
  open,
  chats,
  currentId,
  busy,
  onOpen,
  onDelete,
  onClose,
}: {
  id: string;
  open: boolean;
  chats: Chat[];
  currentId: string;
  busy: boolean;
  onOpen: (chat: Chat) => void;
  onDelete: (id: string) => void;
  onClose: () => void;
}) {
  const t = useTranslations("assistant");
  const date = new Intl.DateTimeFormat(useLocale(), { dateStyle: "medium" });

  return (
    <aside
      id={id}
      aria-label={t("history")}
      className={`${open ? "flex" : "hidden"} absolute inset-y-0 left-0 z-10 w-72 flex-col border-e border-line bg-surface shadow-xl md:static md:flex md:shadow-none`}
    >
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <h2 className="flex-1 font-semibold">{t("history")}</h2>
        <button
          type="button"
          onClick={onClose}
          aria-label={t("close")}
          title={t("close")}
          className="grid size-8 shrink-0 place-items-center rounded-full hover:bg-accent-soft md:hidden"
        >
          <X aria-hidden size={18} />
        </button>
      </div>
      {chats.length === 0 ? (
        <p className="flex-1 p-4 text-sm text-muted">{t("historyEmpty")}</p>
      ) : (
        <ul className="flex-1 overflow-y-auto p-2">
          {chats.map((chat) => (
            <li
              key={chat.id}
              className={`flex items-center rounded-lg ${chat.id === currentId ? "bg-accent-soft" : "hover:bg-accent-soft/50"}`}
            >
              <button
                type="button"
                onClick={() => onOpen(chat)}
                disabled={busy}
                aria-current={chat.id === currentId ? "true" : undefined}
                className="min-w-0 flex-1 px-3 py-2 text-left"
              >
                <span className="block truncate text-sm">{chat.title}</span>
                <span className="block text-xs text-muted">{date.format(chat.updated)}</span>
              </button>
              <button
                type="button"
                onClick={() => onDelete(chat.id)}
                disabled={busy}
                aria-label={t("deleteChat", { title: chat.title })}
                title={t("deleteChat", { title: chat.title })}
                className="me-1 grid size-7 shrink-0 place-items-center rounded-full text-muted hover:bg-surface hover:text-ink"
              >
                <Trash2 aria-hidden size={14} />
              </button>
            </li>
          ))}
        </ul>
      )}
      <p className="border-t border-line p-4 text-xs text-muted">{t("historyNote")}</p>
    </aside>
  );
}
