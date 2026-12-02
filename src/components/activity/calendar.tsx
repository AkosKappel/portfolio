import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import {
  type ActivityData,
  addDays,
  type Category,
  calendarWeeks,
  categories,
  level,
  shades,
  type summarize,
} from "@/lib/activity";
import { formatDay } from "./format";

/**
 * The contribution calendar and the details of one day below it. Hovering a day previews it in
 * the details; clicking or the arrow keys pin it.
 */
export function Calendar({
  data,
  summary,
  sourceIds,
  category,
  year,
  start,
  end,
  selected,
  onSelect,
}: {
  data: ActivityData;
  summary: ReturnType<typeof summarize>;
  sourceIds: string[];
  category: Category | null;
  year: number | null;
  start: string;
  end: string;
  selected: string;
  onSelect: (date: string) => void;
}) {
  const t = useTranslations("activity");
  const locale = useLocale();
  const [hovered, setHovered] = useState<string | null>(null);
  const shown = hovered ?? selected;
  // A year always spans its full grid, so the current one doesn't start as a few lone columns.
  const weeks = calendarWeeks(start, year ? `${year}-12-31` : end);
  const period = year ? t("inYear", { year }) : t("inLastYear");
  const formatDate = (date: string, options: Intl.DateTimeFormatOptions) =>
    formatDay(locale, date, options);
  const dayCounts = data.days[shown] ?? {};

  // The newest days are on the right; show them first when the calendar has to scroll.
  const scroller = useRef<HTMLDivElement>(null);
  useEffect(() => {
    scroller.current?.scrollTo({ left: scroller.current.scrollWidth });
  }, []);

  function onKeyDown(event: React.KeyboardEvent) {
    const step = { ArrowUp: -1, ArrowDown: 1, ArrowLeft: -7, ArrowRight: 7 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = addDays(selected, step);
    if (next < start || next > end) return;
    onSelect(next);
    scroller.current?.querySelector<HTMLElement>(`[data-date="${next}"]`)?.focus();
  }

  return (
    <section aria-labelledby="calendar-heading" className="min-w-0">
      <h2 id="calendar-heading" className="text-2xl font-semibold">
        {category
          ? `${t(`counts.${category}`, { count: summary.total })} ${period}`
          : t("total", {
              count: summary.total,
              total: new Intl.NumberFormat(locale).format(summary.total),
              period,
            })}
      </h2>
      <div className="mt-5 rounded-2xl border border-line bg-surface p-4 sm:p-6">
        <div ref={scroller} className="overflow-x-auto">
          <fieldset
            aria-describedby="calendar-hint"
            onKeyDown={onKeyDown}
            onMouseLeave={() => setHovered(null)}
            className="grid min-w-[44rem] gap-[3px] text-xs text-muted"
            style={{ gridTemplateColumns: `auto repeat(${weeks.length}, minmax(0, 1fr))` }}
          >
            <legend className="sr-only">{t("calendar")}</legend>
            {weeks.map((week, column) => {
              const monthStart = week.find((date) => date?.endsWith("-01"));
              return monthStart ? (
                <span
                  key={monthStart}
                  aria-hidden
                  className="pb-1 whitespace-nowrap"
                  style={{ gridColumn: column + 2, gridRow: 1 }}
                >
                  {formatDate(monthStart, { month: "short" })}
                </span>
              ) : null;
            })}
            {[0, 2, 4, 6].map((weekday) => (
              <span
                key={weekday}
                aria-hidden
                className="self-center pr-2 leading-none"
                style={{ gridColumn: 1, gridRow: weekday + 2 }}
              >
                {formatDate(addDays("2024-01-01", weekday), { weekday: "short" })}
              </span>
            ))}
            {weeks.flatMap((week, column) =>
              week.map((date, weekday) => {
                if (!date) return null;
                if (date > end) {
                  return (
                    <span
                      key={date}
                      aria-hidden
                      style={{ gridColumn: column + 2, gridRow: weekday + 2 }}
                      className="aspect-square rounded-[3px] border border-ink/8"
                    />
                  );
                }
                const count = summary.totals.get(date) ?? 0;
                return (
                  <button
                    key={date}
                    type="button"
                    data-date={date}
                    tabIndex={date === selected ? 0 : -1}
                    aria-label={t("day", {
                      date: formatDate(date, { dateStyle: "medium" }),
                      count,
                    })}
                    aria-pressed={date === selected}
                    onClick={() => onSelect(date)}
                    onMouseEnter={() => setHovered(date)}
                    style={{ gridColumn: column + 2, gridRow: weekday + 2 }}
                    className={`aspect-square rounded-[3px] ${shades[level(count, summary.thresholds)]} outline-offset-1 hover:outline-2 hover:outline-muted aria-pressed:outline-2 aria-pressed:outline-ink`}
                  />
                );
              }),
            )}
          </fieldset>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-muted">
          <p id="calendar-hint">{t("keyboardHint")}</p>
          <div aria-hidden className="flex items-center gap-1">
            {t("less")}
            {shades.map((shade) => (
              <span key={shade} className={`size-3 rounded-[3px] ${shade}`} />
            ))}
            {t("more")}
          </div>
        </div>
      </div>

      <div aria-live="polite" className="mt-4 rounded-2xl border border-line bg-surface p-4 sm:p-6">
        <p className="font-medium">
          {formatDate(shown, { dateStyle: "full" })}
          <span className="text-muted">
            {" · "}
            {t("contributions", { count: summary.totals.get(shown) ?? 0 })}
          </span>
        </p>
        <ul className="mt-2 grid gap-1 text-muted">
          {data.sources
            .filter((source) => sourceIds.includes(source.id) && dayCounts[source.id])
            .map((source) => (
              <li key={source.id}>
                <span className="text-ink">{source.label}</span>
                {": "}
                {categories
                  .filter((type) => dayCounts[source.id][type])
                  .map((type) => t(`counts.${type}`, { count: dayCounts[source.id][type] ?? 0 }))
                  .join(", ")}
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
}
