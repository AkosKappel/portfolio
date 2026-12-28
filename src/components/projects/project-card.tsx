import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { type ReactNode, ViewTransition } from "react";
import { type ProjectSummary, pick } from "@/content/types";
import { Link } from "@/i18n/navigation";
import { yearRange } from "@/lib/format";
import { ProjectPlaceholder } from "./project-placeholder";

/** "2024", "2024 – 2026", or "2025 – now" with the translated word for now. */
export function projectYears(project: ProjectSummary, now: string) {
  return yearRange(project.year, project.ongoing ? now : project.until);
}

export function ProjectMedia({
  project,
  sizes,
  loading,
  natural = false,
}: {
  project: ProjectSummary;
  sizes: string;
  /** "preload" for the page's hero image, "eager" for images that start above the fold. */
  loading?: "preload" | "eager";
  /** Show the whole screenshot at its own aspect ratio instead of a cropped 16:10 frame. */
  natural?: boolean;
}) {
  const locale = useLocale();
  return (
    <ViewTransition name={`project-${project.slug}`} share="project-media" default="none">
      <div
        className="relative overflow-hidden rounded-lg border border-line bg-surface transition-[border-color,box-shadow,translate] duration-200 group-hover:-translate-y-0.5 group-hover:border-accent group-hover:shadow-[0_12px_28px_-14px_rgb(20_34_51/0.45)]"
        style={{
          aspectRatio:
            natural && project.image
              ? `${project.image.width} / ${project.image.height}`
              : "16 / 10",
        }}
      >
        {project.image ? (
          <Image
            src={project.image.src}
            alt={pick(project.image.alt, locale)}
            fill
            sizes={sizes}
            preload={loading === "preload"}
            loading={loading === "eager" ? "eager" : undefined}
            className={natural ? "object-contain" : "object-cover object-top"}
          />
        ) : (
          <ProjectPlaceholder title={project.title} />
        )}
      </div>
    </ViewTransition>
  );
}

export function ProjectCard({
  project,
  headingLevel = "h3",
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  loading,
  stack,
}: {
  project: ProjectSummary;
  /** Rendered on the server with `CardStack`, so the logo data stays out of client bundles. */
  stack: ReactNode;
  /** "eager" for cards that start above the fold, "preload" for the page's main image. */
  loading?: "preload" | "eager";
  headingLevel?: "h2" | "h3";
  sizes?: string;
}) {
  const locale = useLocale();
  const t = useTranslations("common");
  const Heading = headingLevel;
  return (
    <article className="group relative flex flex-col">
      <ProjectMedia project={project} sizes={sizes} loading={loading} />
      <div className="mt-4 flex items-baseline justify-between gap-3">
        <Heading className="text-xl font-semibold">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1 decoration-2 underline-offset-4 after:absolute after:inset-0 after:content-[''] group-hover:text-accent group-hover:underline"
          >
            {project.title}
            <ArrowUpRight
              aria-hidden
              size={18}
              className="opacity-0 transition-opacity group-hover:opacity-100"
            />
          </Link>
        </Heading>
        <p className="shrink-0 text-sm text-muted">{projectYears(project, t("present"))}</p>
      </div>
      <p className="mt-1.5 text-muted">{pick(project.summary, locale)}</p>
      {stack}
    </article>
  );
}
