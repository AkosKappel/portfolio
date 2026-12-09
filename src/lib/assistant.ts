/**
 * The "ask about me" chat talks to a Cloudflare Worker in the separate `portfolio-assistant` repository. It stays
 * hidden until both values are set, so the site never shows a chat that has nowhere to send.
 */
export const assistantConfig = {
  url: process.env.NEXT_PUBLIC_ASSISTANT_URL,
  turnstileSiteKey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY,
};

export const assistantEnabled = Boolean(assistantConfig.url && assistantConfig.turnstileSiteKey);

/** Answers carry the signature the Worker sent with them, so it accepts them back as its own. */
export type ChatMessage = { role: "user" | "assistant"; content: string; signature?: string };

/** A page of this site an answer was written from. */
export type Source = { path: string; title: string };

/**
 * A message as the chat keeps it. Answers also remember their model, sources and the visitor's
 * rating; a visitor message in recruiter mode is a pasted job description.
 */
export type Turn = ChatMessage & {
  model?: string;
  sources?: Source[];
  rating?: Rating;
  mode?: "recruiter";
};
export type Rating = "up" | "down";

// Recruiter mode takes one longer message: a job description.
export const MAX_JOB_DESCRIPTION_CHARS = 5000;

// The Worker's limits: at most 10 messages, 1,000 characters each and 6,000 in total.
export const MAX_MESSAGE_CHARS = 1000;
const MAX_MESSAGES = 10;
const MAX_TOTAL_CHARS = 6000;

/**
 * The most recent part of the conversation that fits the Worker's limits. It starts with a
 * visitor message, so the model never sees an answer without its question.
 */
export function trimHistory(turns: Turn[]): ChatMessage[] {
  const kept: ChatMessage[] = [];
  let total = 0;
  // Follow-up suggestions are for the visitor, so the model gets its answers without them.
  // A pasted job description would use up the limits on its own; the comparison that follows
  // it says what matters.
  const messages = turns.map(({ role, content, mode, signature }): ChatMessage => {
    if (role === "assistant") {
      // The Worker leaves answers without a signature (cut off, or older) out of the context.
      const text = splitFollowUps(content).text;
      return signature ? { role, content: text, signature } : { role, content: text };
    }
    return {
      role,
      content:
        mode === "recruiter"
          ? "(I pasted a job description to compare with his portfolio.)"
          : content,
    };
  });
  for (const message of messages.reverse()) {
    if (kept.length === MAX_MESSAGES || total + message.content.length > MAX_TOTAL_CHARS) break;
    kept.unshift(message);
    total += message.content.length;
  }
  while (kept.length > 0 && kept[0].role !== "user") kept.shift();
  return kept;
}

/**
 * A complete answer ends with this separator and the Worker's signature of the answer. Splitting
 * at it while the answer streams keeps a half-arrived signature out of view.
 */
const SIGNATURE_SEPARATOR = "\u001e";

export function splitSignature(raw: string): { text: string; signature?: string } {
  const at = raw.indexOf(SIGNATURE_SEPARATOR);
  if (at === -1) return { text: raw };
  return { text: raw.slice(0, at), signature: raw.slice(at + 1) || undefined };
}

export type AssistantError = "rateLimited" | "busy" | "botCheck" | "cutOff" | "failed";

export function errorForStatus(status: number): AssistantError {
  if (status === 429) return "rateLimited";
  if (status === 503) return "busy";
  if (status === 403) return "botCheck";
  return "failed";
}

/**
 * The Worker asks the model to end each answer with a line of follow-up questions:
 * ">> What does he build? | Since when?". The chat shows them as buttons, so they are split off.
 * A last line that starts with ">" is hidden while it streams in, before it can be parsed.
 */
export function splitFollowUps(answer: string): { text: string; followUps: string[] } {
  const lines = answer.trimEnd().split("\n");
  const last = lines.at(-1) ?? "";
  if (!/^\s*>/.test(last)) return { text: answer, followUps: [] };
  // Models sometimes repeat the ">>" before every question, so it is removed from each one.
  const followUps = last
    .split("|")
    .map((question) => question.replace(/^\s*>+/, "").trim())
    .filter((question) => question.length > 0 && question.length <= MAX_FOLLOW_UP_CHARS)
    .slice(0, 3);
  return { text: lines.slice(0, -1).join("\n").trimEnd(), followUps };
}

const MAX_FOLLOW_UP_CHARS = 120;

// Same as `site.url`, without pulling the site content into the chat bundle. The knowledge file
// links pages with this origin.
const SITE_ORIGIN = process.env.NEXT_PUBLIC_SITE_URL ?? "https://akoskappel.dev";

/** Reads the Worker's `X-Assistant-Sources` header; anything unexpected counts as no sources. */
export function parseSources(header: string | null): Source[] {
  if (!header) return [];
  try {
    const sources: unknown = JSON.parse(decodeURIComponent(header));
    if (!Array.isArray(sources)) return [];
    return sources.filter(
      (source): source is Source =>
        typeof source?.path === "string" &&
        source.path.startsWith("/") &&
        typeof source.title === "string",
    );
  } catch {
    return [];
  }
}

/** The path of a link to this site, so it opens in the current tab and language; else undefined. */
export function sitePath(href: string): string | undefined {
  const url = new URL(href);
  return url.origin === SITE_ORIGIN ? `${url.pathname}${url.search}${url.hash}` : undefined;
}

// Answers use a little Markdown: paragraphs, bullet and numbered lists, **bold** and links. It is
// turned into data, never HTML, so a model answer cannot inject markup.
export type Inline =
  | { type: "text" | "bold"; text: string }
  | { type: "link"; text: string; href: string };
export type Block =
  | { type: "paragraph"; content: Inline[] }
  | { type: "list"; ordered: boolean; items: Inline[][] };

const INLINE = /\*\*(.+?)\*\*|\[([^\]]+)\]\((https:\/\/[^\s)]+)\)|(https:\/\/[^\s)]+[^\s).,;:!?])/g;

export function parseInline(text: string): Inline[] {
  const parts: Inline[] = [];
  let last = 0;
  for (const match of text.matchAll(INLINE)) {
    if (match.index > last) parts.push({ type: "text", text: text.slice(last, match.index) });
    const [whole, bold, label, href, url] = match;
    // A model can write something link-shaped that is not a URL (`https://a[b`); it stays text.
    if (bold) parts.push({ type: "bold", text: bold });
    else if (label && href && URL.canParse(href)) parts.push({ type: "link", text: label, href });
    else if (url && URL.canParse(url)) {
      parts.push({ type: "link", text: url.replace(/^https:\/\//, ""), href: url });
    } else parts.push({ type: "text", text: whole });
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push({ type: "text", text: text.slice(last) });
  return parts;
}

const BULLET = /^\s*[-*•]\s+(.*)$/;
const NUMBERED = /^\s*\d+[.)]\s+(.*)$/;

export function parseAnswer(answer: string): Block[] {
  const blocks: Block[] = [];
  let paragraph: string[] = [];
  const flush = () => {
    if (paragraph.length) {
      blocks.push({ type: "paragraph", content: parseInline(paragraph.join(" ")) });
    }
    paragraph = [];
  };

  for (const line of answer.split("\n")) {
    const bullet = line.match(BULLET);
    const numbered = line.match(NUMBERED);
    const item = bullet ?? numbered;
    if (item) {
      flush();
      const ordered = Boolean(numbered);
      const previous = blocks.at(-1);
      if (previous?.type === "list" && previous.ordered === ordered) {
        previous.items.push(parseInline(item[1]));
      } else {
        blocks.push({ type: "list", ordered, items: [parseInline(item[1])] });
      }
    } else if (line.trim() === "") {
      flush();
    } else {
      // Headings come back as plain paragraphs; the chat has no room for them.
      paragraph.push(line.replace(/^#+\s*/, "").trim());
    }
  }
  flush();
  return blocks;
}

/** One model's results in one weekly eval run, as the Worker's `GET /evals` serves them. */
export type ModelResult = {
  model: string;
  cases: number;
  answered: number;
  passed: number;
  errors: number;
  followUps: number;
};
export type EvalRun = { date: string; models: ModelResult[]; pagesPicked: number };

const PROVIDERS: Record<string, string> = {
  groq: "Groq",
  gemini: "Google AI Studio",
  openrouter: "OpenRouter",
  "workers-ai": "Workers AI",
};

/** "groq/openai/gpt-oss-120b" becomes "gpt-oss-120b (Groq)". */
export function modelLabel(id: string): string {
  const [provider, ...rest] = id.split("/");
  const name = (rest.at(-1) ?? id).replace(/:free$/, "");
  return `${name} (${PROVIDERS[provider] ?? provider})`;
}

/** The share of answered questions that passed, in whole percent; undefined when none answered. */
export const passRate = ({ passed, answered }: ModelResult) =>
  answered ? Math.round((passed / answered) * 100) : undefined;

type MarkdownLabels = {
  title: string;
  you: string;
  assistant: string;
  jobDescription: string;
  sources: string;
};

/**
 * The conversation as a Markdown file a visitor can keep or forward: each answer with its model
 * and sources as full links, without the follow-up suggestions.
 */
export function conversationMarkdown(turns: Turn[], labels: MarkdownLabels): string {
  const parts = turns.map((turn) => {
    if (turn.role === "user") {
      return turn.mode === "recruiter"
        ? `**${labels.jobDescription}:**\n\n> ${turn.content.trim().replace(/\n/g, "\n> ")}`
        : `**${labels.you}:** ${turn.content.trim()}`;
    }
    const model = turn.model ? ` · ${modelLabel(turn.model)}` : "";
    const sources = turn.sources?.length
      ? `\n\n${labels.sources}: ${turn.sources.map(({ path, title }) => `[${title}](${SITE_ORIGIN}${path})`).join(", ")}`
      : "";
    return `**${labels.assistant}**${model}\n\n${splitFollowUps(turn.content).text.trim()}${sources}`;
  });
  return `# ${labels.title}\n\n${parts.join("\n\n---\n\n")}\n`;
}

/** A saved conversation, kept only in this browser. */
export type Chat = { id: string; title: string; updated: number; turns: Turn[] };

const MAX_CHATS = 30;
const MAX_TITLE_CHARS = 60;

/** The first line of the first question, shortened for the list of previous chats. */
export function chatTitle(turns: Turn[]): string {
  const first = (turns.find((turn) => turn.role === "user")?.content ?? "").trim().split("\n")[0];
  return first.length > MAX_TITLE_CHARS ? `${first.slice(0, MAX_TITLE_CHARS).trimEnd()}…` : first;
}

/**
 * Stores the chat's turns. A new message moves it to the top of the list; a rating only updates
 * it in place, so opening and rating an old chat does not reorder the list.
 */
export function saveChat(chats: Chat[], id: string, turns: Turn[], now: number): Chat[] {
  const saved = chats.find((chat) => chat.id === id);
  if (saved && saved.turns.length === turns.length) {
    return chats.map((chat) => (chat.id === id ? { ...chat, turns } : chat));
  }
  const chat = { id, title: chatTitle(turns), updated: now, turns };
  return [chat, ...chats.filter((other) => other.id !== id)].slice(0, MAX_CHATS);
}
