import type { ReactNode } from "react";

/**
 * Shown on hover of its `group/tip` parent, at once, unlike the browser's delayed title.
 * Visual only: the parents are hidden from screen readers, which get the same facts as text.
 */
export function HoverTip({
  align = "center",
  children,
}: {
  align?: "start" | "center" | "end";
  children: ReactNode;
}) {
  const position = {
    start: "left-0",
    center: "left-1/2 -translate-x-1/2",
    end: "right-0",
  }[align];
  return (
    <span
      className={`pointer-events-none absolute bottom-full z-10 mb-2 hidden rounded-md border border-line bg-surface px-2.5 py-1.5 text-xs font-normal whitespace-nowrap text-ink shadow-md group-hover/tip:block ${position}`}
    >
      {children}
    </span>
  );
}
