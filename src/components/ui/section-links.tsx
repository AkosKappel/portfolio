"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { useCurrentSection } from "./use-current-section";

/**
 * One row of section links that stays under the header and marks the section being read. The row
 * scrolls sideways where the links do not fit, and keeps the current one in view.
 */
export function SectionLinks({
  label,
  sections,
  className = "",
}: {
  label: string;
  sections: { id: string; title: string; icon: ReactNode }[];
  className?: string;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const current = useCurrentSection(sections);

  useEffect(() => {
    const row = rowRef.current;
    const link = row?.querySelector<HTMLElement>("[aria-current]");
    if (!row) return;
    row.scrollTo({
      left: current && link ? link.offsetLeft - (row.clientWidth - link.offsetWidth) / 2 : 0,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }, [current]);

  return (
    <nav
      aria-label={label}
      className={`sticky top-16 z-30 -mx-5 bg-paper/85 backdrop-blur-md sm:-mx-8 print:hidden ${className}`}
    >
      <div
        ref={rowRef}
        className="section-row relative flex gap-2 overflow-x-auto px-5 py-2 sm:px-8"
      >
        {sections.map(({ id, title, icon }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={current === id ? "true" : undefined}
            className="hover-lift inline-flex shrink-0 items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-sm text-muted hover:text-ink aria-[current=true]:border-accent aria-[current=true]:bg-accent-soft aria-[current=true]:text-ink"
          >
            {icon}
            {title}
          </a>
        ))}
      </div>
    </nav>
  );
}
