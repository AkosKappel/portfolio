import { useLocale, useTranslations } from "next-intl";
import type { summarize } from "@/lib/activity";
import { formatDay } from "./format";

/** Active days, streaks and the busiest day of the selected range. */
export function Stats({
  summary,
  year,
}: {
  summary: ReturnType<typeof summarize>;
  year: number | null;
}) {
  const t = useTranslations("activity");
  const locale = useLocale();
  const days = (count: number) => t("days", { count });
  // The current streak only means something when the range reaches today.
  const stats = [
    { label: t("activeDays"), value: days(summary.activeDays) },
    { label: t("longestStreak"), value: days(summary.longestStreak) },
    ...(year ? [] : [{ label: t("currentStreak"), value: days(summary.currentStreak) }]),
    {
      label: t("busiestDay"),
      value: summary.busiest.count ? t("contributions", { count: summary.busiest.count }) : "–",
      detail: summary.busiest.count
        ? formatDay(locale, summary.busiest.date, { dateStyle: "medium" })
        : undefined,
    },
  ];

  return (
    <dl className={`grid grid-cols-2 gap-4 ${year ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
      {stats.map(({ label, value, detail }) => (
        <div key={label} className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
          <dt className="text-sm text-muted">{label}</dt>
          <dd className="mt-1 text-xl font-semibold">{value}</dd>
          {detail ? <dd className="text-sm text-muted">{detail}</dd> : null}
        </div>
      ))}
    </dl>
  );
}
