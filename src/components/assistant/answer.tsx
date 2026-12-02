import { useTranslations } from "next-intl";
import { Fragment, type ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { type Inline, parseAnswer, type Source, sitePath } from "@/lib/assistant";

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

/** An answer's text: paragraphs and lists with bold text and safe links, nothing else. */
export function Answer({ text, onNavigate }: { text: string; onNavigate: () => void }) {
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

/** The pages an answer was written from. */
export function Sources({ sources, onNavigate }: { sources: Source[]; onNavigate: () => void }) {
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
