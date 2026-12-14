import { getNote, notes } from "@/lib/notes";

// /notes/<slug>.md skips the locale proxy (it has an extension), so it lands here. It serves the
// note's Markdown for language models and for cross-posting, without the front matter.
export const dynamicParams = false;

export function generateStaticParams() {
  return notes.map((note) => ({ file: `${note.slug}.md` }));
}

export async function GET(_request: Request, { params }: RouteContext<"/notes/[file]">) {
  const note = getNote((await params).file.replace(/\.md$/, ""));
  if (!note) return new Response("Not found", { status: 404 });
  return new Response(`# ${note.title}\n\n> ${note.summary}\n\n${note.markdown}\n`, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
