import { Check } from "lucide-react";
import { useTranslations } from "next-intl";
import type { ActivityData } from "@/lib/activity";
import { pillButton } from "./format";

/** The year range and the sources (one toggle each) the dashboard counts. */
export function Filters({
  data,
  years,
  year,
  onYear,
  sourceIds,
  onSources,
  inRange,
}: {
  data: ActivityData;
  years: number[];
  year: number | null;
  onYear: (year: number | null) => void;
  sourceIds: string[];
  onSources: (ids: string[]) => void;
  /** Contributions per source in the selected range; sources without any are hidden. */
  inRange: Record<string, number>;
}) {
  const t = useTranslations("activity");
  const allIds = data.sources.map((source) => source.id);

  // The last selected source stays on, so the dashboard never counts nothing.
  function toggleSource(id: string) {
    onSources(
      sourceIds.includes(id)
        ? sourceIds.length > 1
          ? sourceIds.filter((item) => item !== id)
          : sourceIds
        : allIds.filter((item) => sourceIds.includes(item) || item === id),
    );
  }

  return (
    <div className="grid gap-4 rounded-2xl border border-line bg-surface p-4 sm:p-6">
      <fieldset className="flex flex-wrap items-center gap-2">
        <legend className="mb-2 text-sm font-medium text-muted">{t("range")}</legend>
        {[null, ...years].map((option) => (
          <button
            key={option ?? "last"}
            type="button"
            aria-pressed={year === option}
            onClick={() => onYear(option)}
            className={pillButton}
          >
            {option ?? t("lastYear")}
          </button>
        ))}
      </fieldset>
      <fieldset className="flex flex-wrap items-center gap-2">
        <legend className="mb-2 text-sm font-medium text-muted">{t("sources")}</legend>
        {data.sources
          .filter((source) => inRange[source.id])
          .map((source) => (
            <button
              key={source.id}
              type="button"
              aria-pressed={sourceIds.includes(source.id)}
              onClick={() => toggleSource(source.id)}
              className="group inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-sm text-muted transition-colors hover:bg-accent-soft aria-pressed:border-accent aria-pressed:bg-accent-soft aria-pressed:text-ink"
            >
              <Check aria-hidden size={14} className="hidden group-aria-pressed:block" />
              {source.label}
            </button>
          ))}
      </fieldset>
    </div>
  );
}
