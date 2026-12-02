"use client";

import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import {
  type ActivityData,
  addDays,
  type Category,
  commitHours,
  summarize,
  yearTotals,
} from "@/lib/activity";
import { Breakdowns } from "./breakdowns";
import { Calendar } from "./calendar";
import { CommitPattern } from "./commit-pattern";
import { Filters } from "./filters";
import { formatDay } from "./format";
import { LanguagesOverTime } from "./languages-over-time";
import { Stats } from "./stats";

/**
 * The activity page. It holds the filters (range, sources, contribution type) and the selected
 * day; each section renders from them.
 */
export function ActivityDashboard({ data }: { data: ActivityData }) {
  const t = useTranslations("activity");
  const locale = useLocale();
  const currentYear = Number(data.generatedAt.slice(0, 4));
  const [year, setYear] = useState<number | null>(null);
  const [sourceIds, setSourceIds] = useState(data.sources.map((source) => source.id));
  const [category, setCategory] = useState<Category | null>(null);

  // A past year ends on its last day; the current year and the last 12 months end today.
  const endOf = (option: number | null) =>
    option && option < currentYear ? `${option}-12-31` : data.generatedAt;
  const end = endOf(year);
  const start = year ? `${year}-01-01` : addDays(end, -364);
  const [selected, setSelected] = useState(end);
  const summary = summarize(data, sourceIds, start, end, category);

  const firstYear = Number(Object.keys(data.days).sort()[0]?.slice(0, 4) ?? currentYear);
  const years = Array.from(
    { length: currentYear - firstYear + 1 },
    (_, index) => currentYear - index,
  );

  function selectRange(next: number | null) {
    setYear(next);
    setSelected(endOf(next));
  }

  const formatWeekday = (weekday: number, style: "short" | "long") =>
    formatDay(locale, addDays("2024-01-01", weekday), { weekday: style });

  return (
    // One explicit column, so a wide chart scrolls inside its card instead of widening the page.
    <div className="grid grid-cols-1 gap-8">
      <Filters
        data={data}
        years={years}
        year={year}
        onYear={selectRange}
        sourceIds={sourceIds}
        onSources={setSourceIds}
        inRange={
          summarize(
            data,
            data.sources.map((source) => source.id),
            start,
            end,
          ).bySource
        }
      />
      <Calendar
        data={data}
        summary={summary}
        sourceIds={sourceIds}
        category={category}
        year={year}
        start={start}
        end={end}
        selected={selected}
        onSelect={setSelected}
      />
      <Stats summary={summary} year={year} />
      <LanguagesOverTime data={data} sourceIds={sourceIds} highlight={year ? String(year) : null} />
      <Breakdowns
        data={data}
        summary={summary}
        sourceIds={sourceIds}
        category={category}
        onCategory={setCategory}
        years={years}
        perYear={yearTotals(data, sourceIds, category)}
        year={year}
        onYear={selectRange}
      />
      <CommitPattern grid={commitHours(data, sourceIds)} formatWeekday={formatWeekday} />
      <p className="text-sm text-muted">
        {t("updated", { date: formatDay(locale, data.generatedAt, { dateStyle: "long" }) })}
      </p>
    </div>
  );
}
