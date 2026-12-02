import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { type ActivityData, type Category, categories, type summarize } from "@/lib/activity";
import { Bars } from "./bars";

const rowButton =
  "text-left underline-offset-4 hover:underline disabled:no-underline disabled:opacity-60 aria-pressed:font-semibold aria-pressed:underline";

/**
 * Contributions by type, by source and by year. A type or a year can be clicked to filter the
 * whole dashboard by it.
 */
export function Breakdowns({
  data,
  summary,
  sourceIds,
  category,
  onCategory,
  years,
  perYear,
  year,
  onYear,
}: {
  data: ActivityData;
  summary: ReturnType<typeof summarize>;
  sourceIds: string[];
  category: Category | null;
  onCategory: (category: Category | null) => void;
  years: number[];
  perYear: Map<number, number>;
  year: number | null;
  onYear: (year: number | null) => void;
}) {
  const t = useTranslations("activity");
  const number = new Intl.NumberFormat(useLocale());
  const max = (values: Iterable<number>) => Math.max(1, ...values);

  return (
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      <section aria-labelledby="by-type">
        <h2 id="by-type" className="text-2xl font-semibold">
          {t("byType")}
        </h2>
        <p className="mt-1 text-sm text-muted">{t("byTypeHint")}</p>
        <Bars
          rows={categories.map((type) => ({
            key: type,
            label: (
              <button
                type="button"
                aria-pressed={category === type}
                disabled={!summary.byCategory[type] && category !== type}
                onClick={() => onCategory(category === type ? null : type)}
                className={rowButton}
              >
                {t(`categories.${type}`)}
              </button>
            ),
            value: summary.byCategory[type],
          }))}
          max={max(Object.values(summary.byCategory))}
          format={number.format}
          selected={category}
        />
      </section>
      <section aria-labelledby="by-source">
        <h2 id="by-source" className="text-2xl font-semibold">
          {t("bySource")}
        </h2>
        <p className="mt-1 text-sm text-muted">{t("bySourceHint")}</p>
        <Bars
          rows={data.sources
            .filter((source) => sourceIds.includes(source.id) && summary.bySource[source.id])
            .map((source) => ({
              key: source.id,
              label:
                source.kind === "work" ? (
                  <Link
                    href={`/experience#${source.id}`}
                    className="underline-offset-4 hover:underline"
                  >
                    {source.label}
                  </Link>
                ) : (
                  source.label
                ),
              value: summary.bySource[source.id],
            }))}
          max={max(Object.values(summary.bySource))}
          format={number.format}
        />
      </section>
      <section aria-labelledby="by-year">
        <h2 id="by-year" className="text-2xl font-semibold">
          {t("byYear")}
        </h2>
        <p className="mt-1 text-sm text-muted">{t("byYearHint")}</p>
        <Bars
          rows={years.map((option) => ({
            key: String(option),
            label: (
              <button
                type="button"
                aria-pressed={year === option}
                onClick={() => onYear(year === option ? null : option)}
                className={rowButton}
              >
                {option}
              </button>
            ),
            value: perYear.get(option) ?? 0,
          }))}
          max={max(perYear.values())}
          format={number.format}
          selected={year ? String(year) : null}
        />
      </section>
    </div>
  );
}
