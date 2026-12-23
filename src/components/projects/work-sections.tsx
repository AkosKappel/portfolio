import { Blocks, Gauge } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { formatDay } from "@/components/activity/format";
import { type CaseStudy, type ModulePart, pick } from "@/content/types";
import type { Locale } from "@/i18n/routing";
import { DetailSection } from "./detail-sections";
import { ReplayBars } from "./replay-bars";

/** Sections only work projects have, shown on their project page. */

/** The modules I wrote most of or work in most stand out; the ones I barely touched fade back. */
const moduleStyle: Record<ModulePart, string> = {
  large: "border-accent bg-accent-soft",
  main: "border-accent bg-accent-soft",
  features: "border-line bg-surface",
  small: "border-dashed border-line",
};

export async function Modules({
  modules,
  locale,
  anchor,
}: {
  modules?: CaseStudy["modules"];
  locale: Locale;
  anchor: string;
}) {
  if (!modules?.length) return null;
  const t = await getTranslations("experience");
  return (
    <DetailSection id="modules" title={t("modules")} Icon={Blocks} anchor={anchor}>
      <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {modules.map((module) => (
          <li key={module.name.en} className={`rounded-xl border p-3 ${moduleStyle[module.part]}`}>
            <span className="block font-semibold">{pick(module.name, locale)}</span>
            <span className="text-sm text-muted">{t(`parts.${module.part}`)}</span>
          </li>
        ))}
      </ul>
    </DetailSection>
  );
}

/** Optimization steps in order, each with paired bars for the time before and after it. */
export async function Measurements({
  measurements,
  locale,
  anchor,
}: {
  measurements?: CaseStudy["measurements"];
  locale: Locale;
  anchor: string;
}) {
  if (!measurements) return null;
  const t = await getTranslations("experience");
  const number = new Intl.NumberFormat(locale);
  const seconds = new Intl.NumberFormat(locale, {
    style: "unit",
    unit: "second",
    unitDisplay: "narrow",
    maximumFractionDigits: 1,
  });
  const milliseconds = new Intl.NumberFormat(locale, {
    style: "unit",
    unit: "millisecond",
    unitDisplay: "narrow",
  });
  const duration = (ms: number) =>
    ms < 1000 ? milliseconds.format(ms) : seconds.format(ms / 1000);

  return (
    <DetailSection id="measured" title={t("measured")} Icon={Gauge} anchor={anchor}>
      <p className="mt-4 text-lg">{pick(measurements.lead, locale)}</p>
      <p aria-hidden className="mt-5 flex gap-5 text-sm text-muted">
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-5 rounded-full bg-muted/40" />
          {t("before")}
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-5 rounded-full bg-accent" />
          {t("after")}
        </span>
      </p>
      <ol className="mt-4 ml-4 grid gap-8 border-l-2 border-line pl-6">
        {measurements.steps.map((step, stepIndex) => {
          const slowest = Math.max(...step.rows.flatMap((row) => row.ms));
          return (
            <li key={step.title.en} className="relative">
              <span
                aria-hidden
                className="absolute top-0.5 -left-[2.4rem] grid size-7 place-items-center rounded-full bg-accent text-sm font-semibold text-on-accent"
              >
                {stepIndex + 1}
              </span>
              <h3 className="font-semibold text-xl">
                <span className="sr-only">{stepIndex + 1}. </span>
                {pick(step.title, locale)}
              </h3>
              <p className="text-sm text-muted">
                {formatDay(locale, `${step.date}-01`, { month: "long", year: "numeric" })}
              </p>
              <p className="mt-3">{pick(step.text, locale)}</p>
              <ReplayBars label={t("replay")}>
                <ul className="mt-4 grid gap-4">
                  {step.rows.map((row) => (
                    <li key={row.label.en}>
                      <p className="flex flex-wrap justify-between gap-x-4">
                        <span className="font-medium">{pick(row.label, locale)}</span>
                        <span className="text-muted tabular-nums">
                          {t("change", { before: duration(row.ms[0]), after: duration(row.ms[1]) })}
                        </span>
                      </p>
                      <div aria-hidden className="mt-1.5 grid gap-1">
                        {row.ms.map((ms, i) => (
                          <div
                            key={i === 0 ? "before" : "after"}
                            className="rounded-full bg-muted/15"
                            style={{ width: `${(ms / slowest) * 100}%` }}
                          >
                            <div
                              data-ms={ms}
                              className={`h-2.5 rounded-full ${i === 0 ? "bg-muted/40" : "bg-accent"}`}
                            />
                          </div>
                        ))}
                      </div>
                      <p className="mt-1 text-sm text-muted tabular-nums">
                        {t("queriesChange", {
                          before: number.format(row.queries[0]),
                          count: row.queries[1],
                        })}
                      </p>
                    </li>
                  ))}
                </ul>
              </ReplayBars>
            </li>
          );
        })}
      </ol>
      <p className="mt-6 text-sm text-muted">{pick(measurements.note, locale)}</p>
    </DetailSection>
  );
}
