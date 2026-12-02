import type { ReactNode } from "react";

/** A labelled horizontal bar per row, scaled to `max`. */
export function Bars({
  rows,
  max,
  format,
  selected = null,
}: {
  rows: { key: string; label: ReactNode; value: number }[];
  max: number;
  format: (value: number) => string;
  /** Row to emphasise; the others fade while one is selected. */
  selected?: string | null;
}) {
  return (
    <ul className="mt-4 grid gap-3">
      {rows.map((row) => (
        <li key={row.key}>
          <div className="flex justify-between gap-4 text-sm">
            <span>{row.label}</span>
            <span className="tabular-nums text-muted">{format(row.value)}</span>
          </div>
          <div className="mt-1 h-2 rounded-full bg-ink/8">
            <div
              className={`h-full rounded-full bg-accent transition-opacity ${selected && selected !== row.key ? "opacity-30" : ""}`}
              style={{ width: `${(row.value / max) * 100}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
