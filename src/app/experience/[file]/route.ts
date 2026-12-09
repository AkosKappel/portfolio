import { caseStudies } from "@/content/case-studies";
import { buildCaseStudyMarkdown, markdownPath } from "@/lib/llms";

// See src/app/projects/[file]/route.ts: only "<id>.md" paths reach this route.
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((study) => ({ file: markdownPath(study.id) }));
}

export async function GET(_request: Request, { params }: RouteContext<"/experience/[file]">) {
  const { file } = await params;
  const markdown = buildCaseStudyMarkdown(file.replace(/\.md$/, ""));
  if (!markdown) return new Response("Not found", { status: 404 });
  return new Response(markdown, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
