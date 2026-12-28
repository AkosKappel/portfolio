import type { LucideIcon } from "lucide-react";
import { SectionLinks } from "./section-links";

/** Links to the sections of the page, each with an icon for its content. */
export function SectionNav({
  label,
  sections,
  className,
}: {
  label: string;
  sections: { id: string; title: string; Icon: LucideIcon }[];
  className?: string;
}) {
  return (
    <SectionLinks
      label={label}
      className={className}
      sections={sections.map(({ id, title, Icon }) => ({
        id,
        title,
        icon: <Icon aria-hidden size={15} className="shrink-0" />,
      }))}
    />
  );
}
