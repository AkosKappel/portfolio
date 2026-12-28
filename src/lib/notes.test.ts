import { describe, expect, it } from "vitest";
import { allProjects } from "../content/projects";
import { formatNoteDate, notes, parseNote, renderNote } from "./notes";

const source = `---
title: A note
summary: What it is about.
date: 2026-12-14
tags: Docker, self-hosting
draft: true
---

## First step

Text with <script>alert(1)</script> in it.
`;

describe("parseNote", () => {
  it("reads the front matter and the body", () => {
    const note = parseNote("a-note", source);
    expect(note).toMatchObject({
      slug: "a-note",
      title: "A note",
      date: "2026-12-14",
      tags: ["Docker", "self-hosting"],
      draft: true,
    });
    expect(note.markdown.startsWith("## First step")).toBe(true);
  });

  it("rejects a note without a summary or with a bad date", () => {
    expect(() => parseNote("x", source.replace("summary: What it is about.\n", ""))).toThrow(
      /summary/,
    );
    expect(() => parseNote("x", source.replace("2026-12-14", "14.12.2026"))).toThrow(/date/);
  });
});

describe("renderNote", () => {
  it("gives headings ids and shows raw HTML as text", () => {
    const html = renderNote(parseNote("a-note", source));
    expect(html).toContain('<h2 id="first-step">First step</h2>');
    expect(html).toContain("&lt;script&gt;");
    expect(html).not.toContain("<script>");
  });

  it("lets the keyboard reach code blocks and tables that scroll", () => {
    const html = renderNote(
      parseNote("a-note", `${source}\n\`\`\`\nx\n\`\`\`\n\n| a |\n| - |\n| b |\n`),
    );
    expect(html).toContain('<pre tabindex="0">');
    expect(html).toContain('<div class="note-table" tabindex="0"><table>');
  });
});

describe("notes", () => {
  it("name an existing project, so its page can link them", () => {
    const slugs = allProjects.map((project) => project.slug);
    for (const note of notes) if (note.project) expect(slugs, note.slug).toContain(note.project);
  });

  it("are sorted newest first with unique slugs", () => {
    expect(notes.map((note) => note.date)).toEqual(
      [...notes.map((note) => note.date)].sort().reverse(),
    );
    expect(new Set(notes.map((note) => note.slug)).size).toBe(notes.length);
  });

  it("start their body below the title, at level two", () => {
    for (const note of notes) {
      const prose = note.markdown.replace(/^```[\s\S]*?^```/gm, "");
      expect(prose, note.slug).not.toMatch(/^# /m);
    }
  });

  it("formats dates the same in every language", () => {
    expect(formatNoteDate("2026-12-14")).toBe("14 December 2026");
  });
});
