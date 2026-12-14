import { site } from "../content/site";
import { type Note, notes } from "./notes";

const escapeXml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** RSS 2.0 feed of the notes, newest first. */
export function buildNotesFeed(baseUrl: string, items: Note[] = notes) {
  const url = (path: string) => new URL(path, baseUrl).toString();
  const entries = items.map(
    (note) => `    <item>
      <title>${escapeXml(note.title)}</title>
      <link>${url(`/notes/${note.slug}`)}</link>
      <guid isPermaLink="true">${url(`/notes/${note.slug}`)}</guid>
      <pubDate>${new Date(`${note.date}T00:00:00Z`).toUTCString()}</pubDate>
      <description>${escapeXml(note.summary)}</description>
${note.tags.map((tag) => `      <category>${escapeXml(tag)}</category>`).join("\n")}
    </item>`,
  );
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`${site.name}: Notes`)}</title>
    <link>${url("/notes")}</link>
    <atom:link href="${url("/notes/rss.xml")}" rel="self" type="application/rss+xml" />
    <description>Short technical notes from my own projects and work.</description>
    <language>en</language>
${entries.join("\n")}
  </channel>
</rss>
`;
}
