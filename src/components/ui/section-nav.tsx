import type { LucideIcon } from "lucide-react";

/** Links to the sections of the page, each with an icon for its content. */
export function SectionNav({
  label,
  sections,
  className = "",
}: {
  label: string;
  sections: { id: string; title: string; Icon: LucideIcon }[];
  className?: string;
}) {
  return (
    <nav aria-label={label} className={`flex flex-wrap gap-2 print:hidden ${className}`}>
      {sections.map(({ id, title, Icon }) => (
        <a
          key={id}
          href={`#${id}`}
          className="hover-lift inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-sm"
        >
          <Icon aria-hidden size={15} className="shrink-0 text-muted" />
          {title}
        </a>
      ))}
    </nav>
  );
}
