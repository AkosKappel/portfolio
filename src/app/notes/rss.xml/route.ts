import { site } from "@/content/site";
import { buildNotesFeed } from "@/lib/notes-feed";

export const dynamic = "force-static";

export function GET() {
  return new Response(buildNotesFeed(site.url), {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
