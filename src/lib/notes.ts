import { readdirSync, readFileSync } from "node:fs";
import { Marked } from "marked";

/** A technical note: Markdown in src/content/notes/<slug>.md with a small front matter block. */
export type Note = {
  slug: string;
  title: string;
  /** One sentence for the list, link previews and the feed. */
  summary: string;
  /** `YYYY-MM-DD` it was published. */
  date: string;
  tags: string[];
  /** Slug of the project it is about, which links back to it. */
  project?: string;
  /** Shown in development and on preview deployments only, until the owner has reviewed it. */
  draft: boolean;
  markdown: string;
};

// Relative to the project root, where both the build and Vitest run.
const NOTES_DIR = "src/content/notes";

/** Reads `key: value` lines between two `---` lines; tags are comma separated. */
export function parseNote(slug: string, source: string): Note {
  const match = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`Note ${slug} has no front matter`);
  const fields = Object.fromEntries(
    match[1].split("\n").map((line) => {
      const colon = line.indexOf(":");
      return [line.slice(0, colon).trim(), line.slice(colon + 1).trim()];
    }),
  );
  for (const key of ["title", "summary", "date"]) {
    if (!fields[key]) throw new Error(`Note ${slug} is missing "${key}"`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fields.date)) throw new Error(`Note ${slug} has a bad date`);
  return {
    slug,
    title: fields.title,
    summary: fields.summary,
    date: fields.date,
    tags: (fields.tags ?? "")
      .split(",")
      .map((tag: string) => tag.trim())
      .filter(Boolean),
    project: fields.project,
    draft: fields.draft === "true",
    markdown: match[2].trim(),
  };
}

const showDrafts = process.env.VERCEL_ENV !== "production";

/** Published notes, newest first; drafts too outside production. */
export const notes: Note[] = readdirSync(NOTES_DIR)
  .filter((file) => file.endsWith(".md"))
  .map((file) => parseNote(file.slice(0, -3), readFileSync(`${NOTES_DIR}/${file}`, "utf8")))
  .filter((note) => showDrafts || !note.draft)
  .sort((a, b) => b.date.localeCompare(a.date));

export function getNote(slug: string) {
  return notes.find((note) => note.slug === slug);
}

export const notePath = (slug: string) => `${NOTES_DIR}/${slug}.md`;

/** The RSS feed, linked from the head of every notes page. */
export const feed = { "application/rss+xml": "/notes/rss.xml" };

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const headingId = (text: string) =>
  text
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z]+;/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const markdown = new Marked({
  renderer: {
    // Notes are plain Markdown: raw HTML shows as text instead of reaching the page.
    html: ({ text }) => escapeHtml(text),
    heading({ tokens, depth }) {
      const text = this.parser.parseInline(tokens);
      return `<h${depth} id="${headingId(text)}">${text}</h${depth}>\n`;
    },
  },
});

export function renderNote(note: Note) {
  // Code blocks and tables can scroll sideways on a phone, so the keyboard has to reach them too.
  return markdown
    .parse(note.markdown, { async: false })
    .replaceAll("<pre>", '<pre tabindex="0">')
    .replaceAll("<table>", '<div class="note-table" tabindex="0"><table>')
    .replaceAll("</table>", "</table></div>");
}

/** The date as "14 December 2026", the same in every language since the notes are in English. */
export function formatNoteDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
