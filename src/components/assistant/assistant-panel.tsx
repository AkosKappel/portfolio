"use client";

import {
  ArrowDown,
  Briefcase,
  CalendarCheck,
  Check,
  CircleAlert,
  Copy,
  Download,
  FolderGit2,
  Layers,
  Maximize2,
  Mic,
  MicOff,
  PanelLeft,
  RotateCcw,
  Send,
  Sparkles,
  Square,
  SquarePen,
  ThumbsDown,
  ThumbsUp,
  Trash2,
  X,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Fragment, type ReactNode, useEffect, useId, useRef, useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import {
  type AssistantError,
  assistantConfig,
  type Chat,
  conversationMarkdown,
  errorForStatus,
  type Inline,
  MAX_JOB_DESCRIPTION_CHARS,
  MAX_MESSAGE_CHARS,
  modelLabel,
  parseAnswer,
  parseSources,
  type Rating,
  type Source,
  saveChat,
  sitePath,
  splitFollowUps,
  type Turn,
  trimHistory,
} from "@/lib/assistant";
import { useSpeech } from "./use-speech";
import { useTurnstile } from "./use-turnstile";

// Chats stay in this browser, so the visitor can come back to them on /chat. Each tab remembers
// which chat it shows, so the floating chat and /chat continue the same conversation.
const CHATS_KEY = "assistant-chats";
const CURRENT_KEY = "assistant-chat";

function readChats(): Chat[] {
  try {
    const saved = JSON.parse(localStorage.getItem(CHATS_KEY) ?? "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function writeChats(chats: Chat[]) {
  try {
    localStorage.setItem(CHATS_KEY, JSON.stringify(chats));
  } catch {
    // Storage can be full or blocked; the chat still works without it.
  }
}

function rememberChat(id: string) {
  try {
    sessionStorage.setItem(CURRENT_KEY, id);
  } catch {
    // Without storage a reload starts a new chat.
  }
  return id;
}

function currentChatId() {
  try {
    const id = sessionStorage.getItem(CURRENT_KEY);
    if (id) return id;
  } catch {
    // Falls through to a new chat.
  }
  return rememberChat(crypto.randomUUID());
}

const NOTICE_KEY = "assistant-notice-dismissed";

function noticeDismissed() {
  try {
    return localStorage.getItem(NOTICE_KEY) === "1";
  } catch {
    return false;
  }
}

function InlineText({ parts, onNavigate }: { parts: Inline[]; onNavigate: () => void }) {
  return parts.map((part, index) => {
    const key = `${index}-${part.text}`;
    if (part.type === "bold") return <strong key={key}>{part.text}</strong>;
    if (part.type === "link") {
      // Pages of this site open in the same tab and language; the chat closes so the page shows.
      const path = sitePath(part.href);
      if (path) {
        return (
          <Link key={key} href={path} onClick={onNavigate} className="link">
            {part.text}
          </Link>
        );
      }
      return (
        <a key={key} href={part.href} target="_blank" rel="noopener noreferrer" className="link">
          {part.text}
        </a>
      );
    }
    return <Fragment key={key}>{part.text}</Fragment>;
  });
}

function Answer({ text, onNavigate }: { text: string; onNavigate: () => void }) {
  return parseAnswer(text).map((block, index): ReactNode => {
    const key = `${block.type}-${index}`;
    if (block.type === "paragraph") {
      return (
        <p key={key}>
          <InlineText parts={block.content} onNavigate={onNavigate} />
        </p>
      );
    }
    const List = block.ordered ? "ol" : "ul";
    return (
      <List key={key} className={`ps-5 ${block.ordered ? "list-decimal" : "list-disc"}`}>
        {block.items.map((item, itemIndex) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: list items have no identity of their own
          <li key={itemIndex}>
            <InlineText parts={item} onNavigate={onNavigate} />
          </li>
        ))}
      </List>
    );
  });
}

// Pages with their own name in the menu; other sources (projects) use the title the Worker sends.
const NAV_KEYS: Record<
  string,
  "about" | "contact" | "education" | "experience" | "projects" | "skills"
> = {
  "/about": "about",
  "/contact": "contact",
  "/education": "education",
  "/experience": "experience",
  "/projects": "projects",
  "/skills": "skills",
};

function Sources({ sources, onNavigate }: { sources: Source[]; onNavigate: () => void }) {
  const t = useTranslations("assistant");
  const nav = useTranslations("nav");
  return (
    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
      <span>{t("sources")}:</span>
      {sources.map(({ path, title }) => (
        <Link key={path} href={path} onClick={onNavigate} className="link">
          {NAV_KEYS[path] ? nav(NAV_KEYS[path]) : title}
        </Link>
      ))}
    </p>
  );
}

// In the order of the topics in the messages: work, projects, stack, availability.
const TOPIC_ICONS = [Briefcase, FolderGit2, Layers, CalendarCheck];

const iconButton =
  "grid size-7 place-items-center rounded-full text-muted hover:bg-accent-soft hover:text-ink aria-pressed:text-accent";

type Props =
  | { id: string; variant?: "floating"; open: boolean; onClose: () => void }
  | { id: string; variant: "page"; open?: undefined; onClose?: undefined };

const noop = () => {};

/**
 * The chat. `floating` is the panel behind the "Ask about me" button, loaded when the visitor
 * first opens it; `page` fills the /chat page and adds the list of previous chats.
 */
export default function AssistantPanel({
  id,
  variant = "floating",
  open = true,
  onClose = noop,
}: Props) {
  const page = variant === "page";
  const t = useTranslations("assistant");
  const locale = useLocale();
  const titleId = useId();
  const [chatId, setChatId] = useState(currentChatId);
  const [chats, setChats] = useState(readChats);
  const [messages, setMessages] = useState<Turn[]>(
    () => chats.find((chat) => chat.id === chatId)?.turns ?? [],
  );
  const [historyOpen, setHistoryOpen] = useState(false);
  const historyId = useId();
  const [showNotice, setShowNotice] = useState(() => !noticeDismissed());
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<AssistantError | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const [copied, setCopied] = useState<number | null>(null);
  const [recruiter, setRecruiter] = useState(false);
  // False while the visitor has scrolled up to read; new text then stops pulling them down.
  const [atBottom, setAtBottom] = useState(true);
  const pathname = usePathname();
  const input = useRef<HTMLTextAreaElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const lastScrollTop = useRef(0);
  const turnstileBox = useRef<HTMLDivElement>(null);
  const request = useRef<AbortController | null>(null);
  const { url = "", turnstileSiteKey = "" } = assistantConfig;
  const getToken = useTurnstile(turnstileSiteKey, turnstileBox, locale);
  const speech = useSpeech(locale, draft, setDraft);

  // Saves after each finished answer or rating. Reading the list again keeps chats that another
  // tab saved in the meantime.
  useEffect(() => {
    if (busy || messages.length === 0) return;
    const next = saveChat(readChats(), chatId, messages, Date.now());
    writeChats(next);
    setChats(next);
  }, [messages, busy, chatId]);

  /** Shows a saved chat, or starts a new one. */
  function openChat(chat?: Chat) {
    setChatId(rememberChat(chat?.id ?? crypto.randomUUID()));
    setMessages(chat?.turns ?? []);
    setError(null);
    setAtBottom(true);
    setHistoryOpen(false);
    input.current?.focus();
  }

  function deleteChat(id: string) {
    const next = readChats().filter((chat) => chat.id !== id);
    writeChats(next);
    setChats(next);
    if (id === chatId) openChat();
  }

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  // Keeps the newest text in view while an answer streams in, unless the visitor scrolled up. It
  // runs again when the answer ends, to bring the sources and follow-up questions into view.
  // biome-ignore lint/correctness/useExhaustiveDependencies: runs on every new piece of the answer
  useEffect(() => {
    if (atBottom && messages.length > 0) list.current?.scrollTo({ top: list.current.scrollHeight });
  }, [messages, error, busy]);

  function jumpToLatest() {
    setAtBottom(true);
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: "smooth" });
  }

  /** Sends the conversation and streams the answer into a new message at the end. */
  async function ask(history: Turn[]) {
    setError(null);
    setBusy(true);
    setMessages([...history, { role: "assistant", content: "" }]);
    let answer = "";
    let model: string | undefined;
    let sources: Source[] = [];
    const showAnswer = (text: string) =>
      setMessages([...history, { role: "assistant", content: text, model, sources }]);
    // A job description is compared on its own; a chat question brings the conversation along.
    const last = history[history.length - 1];
    const conversation =
      last.mode === "recruiter"
        ? { mode: "recruiter", messages: [{ role: "user", content: last.content }] }
        : { messages: trimHistory(history) };
    const controller = new AbortController();
    request.current = controller;

    try {
      const response = await fetch(`${url}/chat`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          ...conversation,
          locale,
          page: pathname,
          turnstileToken: await getToken(),
        }),
        signal: controller.signal,
      });
      if (!response.ok || !response.body) {
        setMessages(history);
        setError(errorForStatus(response.status));
        setAnnouncement(t(`errors.${errorForStatus(response.status)}`));
        return;
      }
      model = response.headers.get("x-assistant-model") ?? undefined;
      sources = parseSources(response.headers.get("x-assistant-sources"));
      const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += value;
        showAnswer(answer);
      }
      setAnnouncement(splitFollowUps(answer).text);
    } catch {
      if (controller.signal.aborted) {
        // Stopped by the visitor: keep what arrived, or drop the empty answer.
        if (answer) showAnswer(answer);
        else setMessages(history);
        return;
      }
      // A stream that breaks after text arrived keeps the partial answer, marked as cut off.
      const failure = answer ? "cutOff" : "failed";
      if (!answer) setMessages(history);
      setError(failure);
      setAnnouncement(t(`errors.${failure}`));
    } finally {
      request.current = null;
      setBusy(false);
    }
  }

  function submit(text: string) {
    const content = text.trim();
    if (!content || busy) return;
    speech.stop();
    setDraft("");
    setRecruiter(false);
    setAtBottom(true);
    ask([
      ...messages,
      recruiter ? { role: "user", content, mode: "recruiter" } : { role: "user", content },
    ]);
  }

  function retry() {
    // Drops a cut-off answer, so the question is asked again from where it was.
    const history = messages.at(-1)?.role === "assistant" ? messages.slice(0, -1) : messages;
    ask(history);
  }

  function rate(index: number, rating: Rating) {
    const { model } = messages[index];
    setMessages(messages.map((turn, i) => (i === index ? { ...turn, rating } : turn)));
    setAnnouncement(t("thanks"));
    if (!model) return;
    // Best effort: a lost rating is not worth an error message.
    fetch(`${url}/feedback`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ model, rating }),
    }).catch(() => {});
  }

  function download() {
    const markdown = conversationMarkdown(messages, {
      title: t("title"),
      you: t("you"),
      assistant: t("assistant"),
      jobDescription: t("jobDescription"),
      sources: t("sources"),
    });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([markdown], { type: "text/markdown" }));
    link.download = `akos-kappel-chat-${new Date().toISOString().slice(0, 10)}.md`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href));
  }

  async function copy(index: number, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(index);
      setTimeout(() => setCopied((current) => (current === index ? null : current)), 2000);
    } catch {
      // Clipboard access can be denied; the text is still there to select.
    }
  }

  const suggestions = t.raw("suggestions") as string[];
  const topics = t.raw("topics") as { title: string; questions: string[] }[];
  const Heading = page ? "h1" : "h2";
  // On the page the content keeps a readable width while the scroll area spans the window.
  const column = page ? "px-[max(1rem,calc((100%-48rem)/2))]" : "px-4";
  const lastIndex = messages.length - 1;

  const chat = (
    <section
      id={id}
      role={page ? undefined : "dialog"}
      aria-labelledby={titleId}
      hidden={!open}
      className={
        page
          ? "flex min-w-0 flex-1 flex-col bg-surface/60"
          : "fixed right-3 bottom-20 z-50 [view-transition-name:assistant-panel] flex h-[min(36rem,calc(100dvh-7rem))] w-[min(26rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl sm:right-5 print:hidden"
      }
    >
      <header className={`flex items-start gap-3 border-b border-line py-3 ${column}`}>
        <Sparkles aria-hidden size={page ? 24 : 20} className="mt-0.5 shrink-0 text-accent" />
        <div className="flex-1">
          <Heading id={titleId} className={page ? "text-xl font-semibold" : "font-semibold"}>
            {t("title")}
          </Heading>
          <p className="text-sm text-muted">{t("subtitle")}</p>
        </div>
        {page ? (
          <button
            type="button"
            onClick={() => setHistoryOpen((value) => !value)}
            aria-expanded={historyOpen}
            aria-controls={historyId}
            aria-label={t("showHistory")}
            title={t("showHistory")}
            className="grid size-8 shrink-0 place-items-center rounded-full hover:bg-accent-soft md:hidden"
          >
            <PanelLeft aria-hidden size={16} />
          </button>
        ) : null}
        {messages.length > 0 && !busy ? (
          <button
            type="button"
            onClick={() => openChat()}
            aria-label={t("newChat")}
            title={t("newChat")}
            className="grid size-8 shrink-0 place-items-center rounded-full hover:bg-accent-soft"
          >
            <SquarePen aria-hidden size={16} />
          </button>
        ) : null}
        {messages.length > 0 && !busy ? (
          <button
            type="button"
            onClick={download}
            aria-label={t("download")}
            title={t("download")}
            className="grid size-8 shrink-0 place-items-center rounded-full hover:bg-accent-soft"
          >
            <Download aria-hidden size={16} />
          </button>
        ) : null}
        {page ? null : (
          <>
            <Link
              href="/chat"
              onClick={onClose}
              aria-label={t("fullScreen")}
              title={t("fullScreen")}
              className="grid size-8 shrink-0 place-items-center rounded-full hover:bg-accent-soft"
            >
              <Maximize2 aria-hidden size={16} />
            </Link>
            <button
              type="button"
              onClick={onClose}
              aria-label={t("close")}
              title={t("close")}
              className="grid size-8 shrink-0 place-items-center rounded-full hover:bg-accent-soft"
            >
              <X aria-hidden size={18} />
            </button>
          </>
        )}
      </header>

      <ol
        ref={list}
        aria-label={t("conversation")}
        aria-busy={busy}
        onScroll={(event) => {
          const { scrollTop, scrollHeight, clientHeight } = event.currentTarget;
          // Only scrolling up stops the following. A big piece of the answer can arrive between
          // the chat's own scroll and this event, which must not count as the visitor leaving.
          if (scrollHeight - scrollTop - clientHeight < 40) setAtBottom(true);
          else if (scrollTop < lastScrollTop.current) setAtBottom(false);
          lastScrollTop.current = scrollTop;
        }}
        // Relative, so the screen reader labels (absolutely positioned) stay inside the scroll
        // area instead of stretching the page below it.
        className={`relative flex flex-1 flex-col gap-3 overflow-y-auto py-4 ${column}`}
      >
        {messages.length === 0 ? (
          <li className="grid gap-3">
            {showNotice ? (
              <div className="flex items-start gap-2 rounded-lg bg-accent-soft/50 p-3">
                <p className="text-sm text-muted">
                  {t("notice")}{" "}
                  <Link href="/assistant" onClick={onClose} className="link">
                    {t("howItWorks")}
                  </Link>
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setShowNotice(false);
                    try {
                      localStorage.setItem(NOTICE_KEY, "1");
                    } catch {
                      // Blocked storage only means the notice shows again next time.
                    }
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
                      <section
                        key={topic.title}
                        className="rounded-xl border border-line bg-paper p-4"
                      >
                        <h2 className="flex items-center gap-2 font-semibold">
                          <Icon aria-hidden size={18} className="text-accent" />
                          {topic.title}
                        </h2>
                        <ul className="mt-3 grid gap-2">
                          {topic.questions.map((question) => (
                            <li key={question}>
                              <button
                                type="button"
                                onClick={() => submit(question)}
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
                      <button
                        type="button"
                        onClick={() => submit(suggestion)}
                        className="rounded-full border border-line bg-paper px-3 py-1.5 text-left text-sm hover:border-ink/40"
                      >
                        {suggestion}
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </li>
        ) : null}
        {messages.map((message, index) => {
          if (message.role === "user") {
            return (
              <li
                // biome-ignore lint/suspicious/noArrayIndexKey: messages hold no state of their own, so a key by position stays correct when a chat grows or another chat replaces it
                key={index}
                className="max-w-[85%] self-end rounded-2xl rounded-br-sm bg-accent px-3.5 py-2 text-on-accent"
              >
                <span className="sr-only">{t("you")}: </span>
                {message.mode === "recruiter" ? (
                  <>
                    <strong className="block">{t("jobDescription")}</strong>
                    {message.content.length > 160
                      ? `${message.content.slice(0, 160).trimEnd()}…`
                      : message.content}
                  </>
                ) : (
                  message.content
                )}
              </li>
            );
          }
          const { text, followUps } = splitFollowUps(message.content);
          const streaming = busy && index === lastIndex;
          return (
            <li
              // biome-ignore lint/suspicious/noArrayIndexKey: messages hold no state of their own, so a key by position stays correct when a chat grows or another chat replaces it
              key={index}
              className="grid max-w-[92%] gap-2 self-start"
            >
              <div className="grid gap-2 rounded-2xl rounded-bl-sm border border-line bg-paper px-3.5 py-2">
                <span className="sr-only">{t("assistant")}: </span>
                {text ? (
                  <Answer text={text} onNavigate={onClose} />
                ) : (
                  <span className="text-muted">{t("thinking")}</span>
                )}
              </div>
              {text && !streaming && message.sources?.length ? (
                <Sources sources={message.sources} onNavigate={onClose} />
              ) : null}
              {text && !streaming ? (
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => copy(index, text)}
                    aria-label={copied === index ? t("copied") : t("copy")}
                    title={copied === index ? t("copied") : t("copy")}
                    className={iconButton}
                  >
                    {copied === index ? (
                      <Check aria-hidden size={15} />
                    ) : (
                      <Copy aria-hidden size={15} />
                    )}
                  </button>
                  {message.model ? (
                    <>
                      <button
                        type="button"
                        onClick={() => rate(index, "up")}
                        disabled={Boolean(message.rating)}
                        aria-pressed={message.rating === "up"}
                        aria-label={t("helpful")}
                        title={t("helpful")}
                        className={iconButton}
                      >
                        <ThumbsUp aria-hidden size={15} />
                      </button>
                      <button
                        type="button"
                        onClick={() => rate(index, "down")}
                        disabled={Boolean(message.rating)}
                        aria-pressed={message.rating === "down"}
                        aria-label={t("notHelpful")}
                        title={t("notHelpful")}
                        className={iconButton}
                      >
                        <ThumbsDown aria-hidden size={15} />
                      </button>
                      <Link
                        href="/assistant#models"
                        onClick={onClose}
                        className="ms-1 text-xs text-muted hover:text-ink hover:underline"
                      >
                        {t("answeredBy", { model: modelLabel(message.model) })}
                      </Link>
                    </>
                  ) : null}
                </div>
              ) : null}
              {index === lastIndex && !busy && followUps.length > 0 ? (
                <ul aria-label={t("followUps")} className="flex flex-wrap gap-2">
                  {followUps.map((question) => (
                    <li key={question}>
                      <button
                        type="button"
                        onClick={() => submit(question)}
                        className="rounded-full border border-line bg-paper px-3 py-1.5 text-left text-sm hover:border-ink/40"
                      >
                        {question}
                      </button>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          );
        })}
        {error ? (
          <li className="flex flex-wrap items-center gap-2 text-sm text-red-700 dark:text-red-300">
            <CircleAlert aria-hidden size={16} />
            <span>{t(`errors.${error}`)}</span>
            {error !== "rateLimited" && error !== "botCheck" ? (
              <button type="button" onClick={retry} className="inline-flex items-center gap-1 link">
                <RotateCcw aria-hidden size={14} />
                {t("retry")}
              </button>
            ) : null}
          </li>
        ) : null}
      </ol>

      {atBottom ? null : (
        <div className="relative">
          <button
            type="button"
            onClick={jumpToLatest}
            className="absolute bottom-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-sm shadow-md hover:border-accent"
          >
            <ArrowDown aria-hidden size={14} />
            {t("jumpToLatest")}
          </button>
        </div>
      )}

      <p aria-live="polite" className="sr-only">
        {busy ? "" : announcement}
      </p>

      <form
        className={`grid gap-2 border-t border-line py-3 ${column}`}
        onSubmit={(event) => {
          event.preventDefault();
          submit(draft);
        }}
      >
        {/* Turnstile shows a checkbox here only when Cloudflare is unsure about the visitor. */}
        <div ref={turnstileBox} />
        <button
          type="button"
          onClick={() => {
            setRecruiter((value) => !value);
            input.current?.focus();
          }}
          aria-pressed={recruiter}
          className="inline-flex items-center gap-1.5 justify-self-start rounded-full px-2 py-0.5 text-sm text-muted hover:text-ink aria-pressed:bg-accent-soft aria-pressed:text-ink"
        >
          <Briefcase aria-hidden size={14} />
          {t("recruiter")}
        </button>
        <div className="flex items-end gap-2">
          <label htmlFor={`${id}-input`} className="sr-only">
            {recruiter ? t("recruiterPlaceholder") : t("placeholder")}
          </label>
          <textarea
            id={`${id}-input`}
            ref={input}
            rows={recruiter ? 6 : 1}
            value={draft}
            maxLength={recruiter ? MAX_JOB_DESCRIPTION_CHARS : MAX_MESSAGE_CHARS}
            placeholder={
              speech.listening
                ? t("listening")
                : speech.failed
                  ? t("voiceUnavailable")
                  : recruiter
                    ? t("recruiterPlaceholder")
                    : t("placeholder")
            }
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                submit(draft);
              }
            }}
            className="max-h-32 min-h-10 flex-1 resize-none rounded-xl border border-line bg-paper px-3 py-2 hover:border-ink/40"
          />
          {speech.supported && !busy ? (
            <button
              type="button"
              onClick={() => {
                speech.toggle();
                input.current?.focus();
              }}
              aria-pressed={speech.listening}
              aria-label={speech.listening ? t("voiceStop") : t("voice")}
              title={speech.listening ? t("voiceStop") : t("voice")}
              className="grid size-10 shrink-0 place-items-center rounded-full border border-line text-muted hover:text-ink aria-pressed:border-accent aria-pressed:text-accent"
            >
              {speech.listening ? <MicOff aria-hidden size={18} /> : <Mic aria-hidden size={18} />}
            </button>
          ) : null}
          {busy ? (
            <button
              type="button"
              onClick={() => request.current?.abort()}
              aria-label={t("stop")}
              title={t("stop")}
              className="grid size-10 shrink-0 place-items-center rounded-full bg-accent text-on-accent transition-opacity hover:opacity-90"
            >
              <Square aria-hidden size={16} fill="currentColor" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={draft.trim() === ""}
              aria-label={t("send")}
              title={t("send")}
              className="grid size-10 shrink-0 place-items-center rounded-full bg-accent text-on-accent transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              <Send aria-hidden size={18} />
            </button>
          )}
        </div>
      </form>
    </section>
  );

  if (!page) return chat;

  const date = new Intl.DateTimeFormat(locale, { dateStyle: "medium" });
  // The window minus the header (4rem and its 1px border), so only the conversation scrolls.
  return (
    <div data-chat-page className="relative flex h-[calc(100dvh-4rem-1px)]">
      <aside
        id={historyId}
        aria-label={t("history")}
        className={`${historyOpen ? "flex" : "hidden"} absolute inset-y-0 left-0 z-10 w-72 flex-col border-e border-line bg-surface shadow-xl md:static md:flex md:shadow-none`}
      >
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <h2 className="flex-1 font-semibold">{t("history")}</h2>
          <button
            type="button"
            onClick={() => setHistoryOpen(false)}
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
            {chats.map((saved) => (
              <li
                key={saved.id}
                className={`flex items-center rounded-lg ${saved.id === chatId ? "bg-accent-soft" : "hover:bg-accent-soft/50"}`}
              >
                <button
                  type="button"
                  onClick={() => openChat(saved)}
                  disabled={busy}
                  aria-current={saved.id === chatId ? "true" : undefined}
                  className="min-w-0 flex-1 px-3 py-2 text-left"
                >
                  <span className="block truncate text-sm">{saved.title}</span>
                  <span className="block text-xs text-muted">{date.format(saved.updated)}</span>
                </button>
                <button
                  type="button"
                  onClick={() => deleteChat(saved.id)}
                  disabled={busy}
                  aria-label={t("deleteChat", { title: saved.title })}
                  title={t("deleteChat", { title: saved.title })}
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
      {chat}
    </div>
  );
}
