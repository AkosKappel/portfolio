import { getProject, projects } from "@/content/projects";
import { buildProjectMarkdown, markdownPath } from "@/lib/llms";

// /projects/<slug>.md skips the locale proxy (it has an extension), so it lands here
// instead of in [locale]. Page URLs without ".md" never reach this route.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ file: markdownPath(project.slug) }));
}

export async function GET(_request: Request, { params }: RouteContext<"/projects/[file]">) {
  const { file } = await params;
  const project = getProject(file.replace(/\.md$/, ""));
  if (!project) return new Response("Not found", { status: 404 });
  return new Response(buildProjectMarkdown(project), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
