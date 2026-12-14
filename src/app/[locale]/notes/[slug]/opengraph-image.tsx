import { routing } from "@/i18n/routing";
import { getNote, notes } from "@/lib/notes";
import { ogSize, pageOgImage } from "@/lib/og-image";

export const alt = "Note preview";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => notes.map((note) => ({ locale, slug: note.slug })));
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const note = getNote((await params).slug);
  if (!note) return new Response(null, { status: 404 });
  return pageOgImage({ title: note.title, lead: note.summary, detail: note.tags.join(" · ") });
}
