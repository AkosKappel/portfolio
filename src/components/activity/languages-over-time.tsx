import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { type ActivityData, type LanguageMeasure, languageYears } from "@/lib/activity";
import { pillButton } from "./format";
import { HoverTip } from "./hover-tip";

type LanguageRow = ReturnType<typeof languageYears>["rows"][number];

const seriesColor = (index: number) => `var(--series-${index + 1})`;

/** Each year's languages as a stacked bar, by commits or by changed lines. */
export function LanguagesOverTime({
  data,
  sourceIds,
  highlight,
}: {
  data: ActivityData;
  sourceIds: string[];
  highlight: string | null;
}) {
  const t = useTranslations("activity");
  const locale = useLocale();
  const [measure, setMeasure] = useState<LanguageMeasure>("commits");
  const { languages, rows } = languageYears(data, sourceIds, measure);
  const number = new Intl.NumberFormat(locale);
  const percent = new Intl.NumberFormat(locale, { style: "percent" }).format;
  const compact = new Intl.NumberFormat(locale, { notation: "compact" });
  const totals = rows.reduce(
    (sum, row) => ({
      commits: sum.commits + row.commits,
      added: sum.added + row.added,
      removed: sum.removed + row.removed,
    }),
    { commits: 0, added: 0, removed: 0 },
  );
  const otherName = t("languages.other");
  const otherShare = (row: LanguageRow) => row.other.reduce((sum, item) => sum + item.share, 0);
  const shown = languages.flatMap((name, index) =>
    rows.some((row) => row.shares[index] > 0) ? [{ name, color: seriesColor(index), index }] : [],
  );
  const hasOther = rows.some((row) => otherShare(row) >= 0.005);
  const segments = (row: LanguageRow) => [
    ...shown.map(({ name, color, index }) => ({
      name,
      color,
      share: row.shares[index],
      detail: "",
    })),
    {
      name: otherName,
      color: "var(--series-other)",
      share: otherShare(row),
      detail: row.other
        .filter((item) => item.share >= 0.005)
        .slice(0, 4)
        .map((item) => `${item.language} ${percent(item.share)}`)
        .join(", "),
    },
  ];

  return (
    <section aria-labelledby="languages-over-time">
      <h2 id="languages-over-time" className="text-2xl font-semibold">
        {t("languages.title")}
      </h2>
      <p className="mt-2 text-muted">
        {t("languages.lead")}{" "}
        {rows.length
          ? t("languages.summary", {
              from: rows[0].year,
              commits: totals.commits,
              added: number.format(totals.added),
              removed: number.format(totals.removed),
            })
          : null}
      </p>
      <fieldset className="mt-4 flex flex-wrap items-center gap-2">
        <legend className="sr-only">{t("languages.measure")}</legend>
        {(["commits", "lines"] as const).map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={measure === option}
            onClick={() => setMeasure(option)}
            className={pillButton}
          >
            {t(`languages.by.${option}`)}
          </button>
        ))}
      </fieldset>
      {rows.length ? (
        <div className="mt-4 rounded-2xl border border-line bg-surface p-4 sm:p-6">
          <ul aria-label={t("languages.legend")} className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {[
              ...shown,
              ...(hasOther ? [{ name: otherName, color: "var(--series-other)" }] : []),
            ].map(({ name, color }) => (
              <li key={name} className="inline-flex items-center gap-2">
                <span
                  aria-hidden
                  className="size-3 rounded-[3px]"
                  style={{ backgroundColor: color }}
                />
                {name}
              </li>
            ))}
          </ul>
          <ul className="mt-6 grid gap-3.5">
            {rows.map((row) => (
              <li
                key={row.year}
                className={`grid grid-cols-[3rem_1fr] items-center gap-3 text-sm sm:grid-cols-[3rem_1fr_8.5rem] ${row.year === highlight ? "font-semibold" : ""}`}
              >
                <span className="tabular-nums">{row.year}</span>
                <div aria-hidden className="flex h-6 gap-0.5">
                  {segments(row).map((segment) =>
                    segment.share >= 0.005 ? (
                      <span
                        key={segment.name}
                        className="group/tip relative min-w-1 rounded-[4px] transition-[filter] hover:brightness-110"
                        // Grow factors summing below 1 would leave part of the row empty, so scale them up.
                        style={{
                          flex: `${segment.share * 100} 1 0`,
                          backgroundColor: segment.color,
                        }}
                      >
                        <HoverTip>
                          <span className="font-semibold">{segment.name}</span>{" "}
                          {percent(segment.share)}
                          {segment.detail ? (
                            <span className="block text-muted">{segment.detail}</span>
                          ) : null}
                        </HoverTip>
                      </span>
                    ) : null,
                  )}
                </div>
                <span className="sr-only">
                  {segments(row)
                    .filter((segment) => segment.share >= 0.005)
                    .map((segment) => `${segment.name} ${percent(segment.share)}`)
                    .join(", ")}
                </span>
                <span className="hidden text-right text-xs leading-tight text-muted tabular-nums sm:block">
                  {t("counts.commits", { count: row.commits })}
                  <span className="block">
                    {t("languages.changed", {
                      added: compact.format(row.added),
                      removed: compact.format(row.removed),
                    })}
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <details className="mt-5 text-sm">
            <summary className="cursor-pointer text-muted hover:text-ink">
              {t("languages.table")}
            </summary>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-right tabular-nums">
                <thead className="text-muted">
                  <tr>
                    <th scope="col" className="py-1 pr-3 text-left font-medium">
                      {t("languages.year")}
                    </th>
                    {[...shown.map((item) => item.name), ...(hasOther ? [otherName] : [])].map(
                      (name) => (
                        <th
                          key={name}
                          scope="col"
                          className="px-2 py-1 font-medium whitespace-nowrap"
                        >
                          {name}
                        </th>
                      ),
                    )}
                    {[t("languages.commits"), t("languages.added"), t("languages.removed")].map(
                      (name) => (
                        <th
                          key={name}
                          scope="col"
                          className="px-2 py-1 font-medium whitespace-nowrap"
                        >
                          {name}
                        </th>
                      ),
                    )}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.year} className="border-t border-line">
                      <th scope="row" className="py-1 pr-3 text-left font-medium">
                        {row.year}
                      </th>
                      {shown.map(({ name, index }) => (
                        <td key={name} className="px-2 py-1">
                          {row.shares[index] >= 0.005 ? percent(row.shares[index]) : "–"}
                        </td>
                      ))}
                      {hasOther ? (
                        <td className="px-2 py-1">
                          {otherShare(row) >= 0.005 ? percent(otherShare(row)) : "–"}
                        </td>
                      ) : null}
                      <td className="px-2 py-1">{number.format(row.commits)}</td>
                      <td className="px-2 py-1">{number.format(row.added)}</td>
                      <td className="px-2 py-1">{number.format(row.removed)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
          <p className="mt-4 text-xs text-muted">{t(`languages.note.${measure}`)}</p>
        </div>
      ) : (
        <p className="mt-4 text-muted">{t("pattern.empty")}</p>
      )}
    </section>
  );
}
