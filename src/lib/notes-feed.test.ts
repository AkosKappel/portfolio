import { describe, expect, it } from "vitest";
import { buildNotesFeed } from "./notes-feed";

describe("buildNotesFeed", () => {
  it("links each note and escapes its text", () => {
    const xml = buildNotesFeed("https://example.com", [
      {
        slug: "a-note",
        title: "Tests & <types>",
        summary: "Why.",
        date: "2026-12-14",
        tags: ["Testing"],
        draft: false,
        markdown: "",
      },
    ]);
    expect(xml).toContain("<link>https://example.com/notes/a-note</link>");
    expect(xml).toContain("<title>Tests &amp; &lt;types&gt;</title>");
    expect(xml).toContain("<pubDate>Mon, 14 Dec 2026 00:00:00 GMT</pubDate>");
    expect(xml).toContain('href="https://example.com/notes/rss.xml"');
  });
});
