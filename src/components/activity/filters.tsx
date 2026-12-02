import { Check } from "lucide-react";
import { useTranslations } from "next-intl";
import type { ActivityData } from "@/lib/activity";
import { pillButton } from "./format";

/** The year range and the sources (presets plus one toggle per source) the dashboard counts. */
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
  const presets = [
    { key: "all" as const, ids: allIds },
    ...(["personal", "work"] as const).map((kind) => ({
      key: kind,
      ids: data.sources.filter((source) => source.kind === kind).map((source) => source.id),
    })),
  ].filter((preset) => preset.ids.some((id) => inRange[id]));
  const isSelection = (ids: string[]) =>
    ids.length === sourceIds.length && ids.every((id) => sourceIds.includes(id));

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
        {presets.map((preset) => (
          <button
            key={preset.key}
            type="button"
            aria-pressed={isSelection(preset.ids)}
            onClick={() => onSources(preset.ids)}
            className={pillButton}
          >
            {t(`presets.${preset.key}`)}
          </button>
        ))}
        <span aria-hidden className="mx-1 h-6 w-px bg-line" />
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
              <span className="text-xs text-muted">{t(`kinds.${source.kind}`)}</span>
            </button>
          ))}
      </fieldset>
    </div>
  );
}
