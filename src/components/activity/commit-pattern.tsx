import { useTranslations } from "next-intl";
import { level, quartiles, shades } from "@/lib/activity";
import { HoverTip } from "./hover-tip";

/** Commits by weekday and hour of day, as a heatmap with a one-line summary. */
export function CommitPattern({
  grid,
  formatWeekday,
}: {
  grid: number[][];
  formatWeekday: (weekday: number, style: "short" | "long") => string;
}) {
  const t = useTranslations("activity");
  const total = grid.flat().reduce((sum, count) => sum + count, 0);
  const thresholds = quartiles(grid.flat());
  const byWeekday = grid.map((row) => row.reduce((sum, count) => sum + count, 0));
  const byHour = grid[0].map((_, hour) => grid.reduce((sum, row) => sum + row[hour], 0));
  const percent = (part: number) => Math.round((part / Math.max(1, total)) * 100);

  return (
    <section aria-labelledby="commit-pattern">
      <h2 id="commit-pattern" className="text-2xl font-semibold">
        {t("pattern.title")}
      </h2>
      <p className="mt-2 text-muted">
        {total
          ? t("pattern.summary", {
              weekday: formatWeekday(byWeekday.indexOf(Math.max(...byWeekday)), "long"),
              hour: byHour.indexOf(Math.max(...byHour)),
              weekend: percent(byWeekday[5] + byWeekday[6]),
              evening: percent(byHour.slice(19).reduce((sum, count) => sum + count, 0)),
            })
          : t("pattern.empty")}
      </p>
      <div className="mt-4 rounded-2xl border border-line bg-surface p-4 sm:p-6">
        <div
          aria-hidden
          className="grid gap-px text-xs text-muted sm:gap-[3px]"
          style={{ gridTemplateColumns: "auto repeat(24, minmax(0, 1fr))" }}
        >
          {grid.map((row, weekday) => [
            <span
              key={`label-${formatWeekday(weekday, "short")}`}
              className="self-center pr-2 leading-none"
            >
              {formatWeekday(weekday, "short")}
            </span>,
            ...row.map((count, hour) => (
              <span
                // biome-ignore lint/suspicious/noArrayIndexKey: the grid is a fixed 7 by 24
                key={`${weekday}-${hour}`}
                className={`group/tip relative h-4 rounded-[3px] hover:ring-2 hover:ring-ink/50 sm:h-5 ${shades[level(count, thresholds)]}`}
              >
                <HoverTip align={hour < 4 ? "start" : hour > 19 ? "end" : "center"}>
                  {t("pattern.cell", { weekday: formatWeekday(weekday, "long"), hour, count })}
                </HoverTip>
              </span>
            )),
          ])}
          <span />
          {byHour.map((_, hour) => (
            <span
              // biome-ignore lint/suspicious/noArrayIndexKey: one label per hour
              key={hour}
              className="pt-1 text-center whitespace-nowrap"
            >
              {hour % 3 === 0 ? hour : ""}
            </span>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted">{t("pattern.note")}</p>
      </div>
    </section>
  );
}
