"use client";

import { useCurrentSection } from "./use-current-section";

/** Section links that mark the section currently in view, so the long page keeps its place. */
export function CvNav({
  label,
  sections,
}: {
  label: string;
  sections: { id: string; title: string; icon: React.ReactNode }[];
}) {
  const current = useCurrentSection(sections) ?? sections[0]?.id;

  return (
    <nav aria-label={label} className="print:hidden">
      <ul className="flex flex-wrap gap-1.5 lg:flex-col lg:gap-0.5">
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              aria-current={current === section.id ? "true" : undefined}
              className="flex items-center gap-2.5 rounded-lg border border-line px-3 py-1.5 text-sm text-muted transition-colors hover:bg-accent-soft hover:text-ink aria-[current=true]:bg-accent-soft aria-[current=true]:font-medium aria-[current=true]:text-ink lg:border-transparent"
            >
              {section.icon}
              {section.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
