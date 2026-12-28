"use client";

import { rankItem, rankings } from "@tanstack/match-sorter-utils";
import {
  columnFilteringFeature,
  createColumnHelper,
  createFilteredRowModel,
  createSortedRowModel,
  type FilterFn,
  filterFn_arrIncludes,
  functionalUpdate,
  globalFilteringFeature,
  rowSortingFeature,
  type SortingState,
  sortFn_alphanumeric,
  sortFn_basic,
  tableFeatures,
  type Updater,
  useTable,
} from "@tanstack/react-table";
import {
  ArrowDown,
  ArrowUp,
  Brain,
  Briefcase,
  ChevronDown,
  Gamepad2,
  Globe,
  LayoutGrid,
  type LucideIcon,
  Rows3,
  Search,
  Server,
  Shapes,
  Sigma,
  Trophy,
  X,
} from "lucide-react";
import { usePathname, useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { type ReactNode, Suspense, useEffect, useId, useMemo, useSyncExternalStore } from "react";
import { LogoMark, type LogoRef } from "@/components/ui/tech-logo-mark";
import { type ProjectArea, type ProjectSummary, pick } from "@/content/types";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { usesTech } from "@/lib/tech-match";
import { ProjectCard, projectYears } from "./project-card";

const features = tableFeatures({
  columnFilteringFeature,
  globalFilteringFeature,
  rowSortingFeature,
  filteredRowModel: createFilteredRowModel(),
  sortedRowModel: createSortedRowModel(),
  filterFns: { arrIncludes: filterFn_arrIncludes },
  sortFns: { alphanumeric: sortFn_alphanumeric, basic: sortFn_basic },
});

type Features = typeof features;

/**
 * Ranks each field on its own so a loose match in a long summary cannot win:
 * titles and technologies allow missing letters ("kotln" finds Kotlin),
 * the summary only matches whole substrings. A query that names a technology exactly
 * (as the skills page links do) keeps only the projects that use it, so "Java" leaves
 * out JavaScript projects.
 */
function fuzzyFilter(locale: Locale, techNames: Set<string>): FilterFn<Features, ProjectSummary> {
  return (row, _columnId, value: string) =>
    techNames.has(value.trim().toLowerCase())
      ? usesTech(row.original.stack, value)
      : rankItem(row.original, value, {
          accessors: [
            (project) => project.title,
            (project) => project.stack,
            { accessor: (project) => pick(project.summary, locale), threshold: rankings.CONTAINS },
          ],
        }).passed;
}

const helper = createColumnHelper<Features, ProjectSummary>();
// Headers are message keys in "projects.columns".
const columns = helper.columns([
  helper.accessor("title", { header: "title", sortFn: "alphanumeric" }),
  helper.accessor("year", { header: "year", sortFn: "basic", sortDescFirst: true }),
  helper.accessor("areas", { header: "area", filterFn: "arrIncludes", enableSorting: false }),
  helper.accessor("kind", { header: "kind", enableSorting: false }),
  // Target column for the global search; the filter ranks the project's fields itself.
  helper.accessor((project) => project.title, { id: "search", header: "search" }),
]);

const areas: { value: ProjectArea | ""; Icon: LucideIcon }[] = [
  { value: "", Icon: Shapes },
  { value: "work", Icon: Briefcase },
  { value: "web", Icon: Globe },
  { value: "ai", Icon: Brain },
  { value: "math", Icon: Sigma },
  { value: "infrastructure", Icon: Server },
  { value: "games", Icon: Gamepad2 },
  { value: "challenges", Icon: Trophy },
];
const sortOptions = [
  { value: "", key: "recommended" },
  { value: "year-desc", key: "newest" },
  { value: "year-asc", key: "oldest" },
  { value: "title-asc", key: "name" },
] as const;

/*
  The filters live in the query string. Reading it from `location` instead of `useSearchParams`
  lets the server render the full list and the client hydrate it; `useSearchParams` makes a
  static page skip server rendering of the archive and build it again on the client.
*/
const searchListeners = new Set<() => void>();

function subscribeToSearch(listener: () => void) {
  searchListeners.add(listener);
  window.addEventListener("popstate", listener);
  return () => {
    searchListeners.delete(listener);
    window.removeEventListener("popstate", listener);
  };
}

function replaceUrl(url: string) {
  window.history.replaceState(null, "", url);
  for (const listener of searchListeners) listener();
}

/**
 * Tells the archive about navigations that change only the query string, such as the Projects
 * link in the header while filters are on. On its own under Suspense, it leaves the archive in
 * the static HTML.
 */
function SearchWatcher() {
  const searchParams = useSearchParams();
  // biome-ignore lint/correctness/useExhaustiveDependencies: the effect runs because they changed
  useEffect(() => {
    for (const listener of searchListeners) listener();
  }, [searchParams]);
  return null;
}

function toSorting(value: string | null): SortingState {
  const [id, direction] = (value ?? "").split("-");
  return id && direction ? [{ id, desc: direction === "desc" }] : [];
}

function fromSorting(sorting: SortingState) {
  const [first] = sorting;
  return first ? `${first.id}-${first.desc ? "desc" : "asc"}` : "";
}

export function ProjectArchive({
  projects,
  stacks,
  logos,
}: {
  projects: ProjectSummary[];
  /** Card stack badges per slug, rendered on the server so the logo data stays out of this bundle. */
  stacks: Record<string, ReactNode>;
  /** Logo per technology for the table view, without path data. */
  logos: Record<string, LogoRef>;
}) {
  const t = useTranslations("projects");
  const tCommon = useTranslations("common");
  const locale = useLocale();
  // The real browser path (with the locale prefix), for history updates.
  const pathname = usePathname();
  const search = useSyncExternalStore(
    subscribeToSearch,
    () => window.location.search,
    () => "",
  );
  const searchParams = useMemo(() => new URLSearchParams(search), [search]);
  const searchId = useId();
  const globalFilterFn = useMemo(() => {
    const techNames = new Set(
      projects.flatMap((project) => project.stack.map((t) => t.toLowerCase())),
    );
    return fuzzyFilter(locale, techNames);
  }, [locale, projects]);

  const query = searchParams.get("q") ?? "";
  const area = searchParams.get("area") ?? "";
  const view = searchParams.get("view") === "table" ? "table" : "grid";
  const sorting = toSorting(searchParams.get("sort"));

  const setParams = (changes: Record<string, string>) => {
    const params = new URLSearchParams(searchParams);
    for (const [key, value] of Object.entries(changes)) {
      if (value) params.set(key, value);
      else params.delete(key);
    }
    const next = params.toString();
    // Native history updates change the filters without a server round trip.
    replaceUrl(next ? `${pathname}?${next}` : pathname);
  };
  const setParam = (key: string, value: string) => setParams({ [key]: value });

  const table = useTable({
    features,
    columns,
    data: projects,
    state: {
      globalFilter: query,
      columnFilters: area ? [{ id: "areas", value: [area] }] : [],
      sorting,
    },
    onSortingChange: (updater: Updater<SortingState>) =>
      setParam("sort", fromSorting(functionalUpdate(updater, sorting))),
    globalFilterFn,
    getColumnCanGlobalFilter: (column) => column.id === "search",
  });

  const rows = table.getRowModel().rows;
  const filtered = Boolean(query || area);

  return (
    <div>
      <Suspense>
        <SearchWatcher />
      </Suspense>
      <div className="grid gap-4 rounded-2xl border border-line bg-surface p-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-0 flex-1 basis-64">
            <label htmlFor={searchId} className="sr-only">
              {t("searchLabel")}
            </label>
            <Search
              aria-hidden
              size={18}
              className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted"
            />
            <input
              id={searchId}
              type="search"
              value={query}
              onChange={(event) => setParam("q", event.target.value)}
              placeholder={t("searchPlaceholder")}
              className="h-10 w-full rounded-full border border-line bg-paper pr-4 pl-10 placeholder:text-muted hover:border-accent focus:border-accent focus:outline-none"
            />
          </div>
          <div className="flex items-center gap-2">
            <label htmlFor={`${searchId}-sort`} className="text-sm text-muted">
              {t("sort")}
            </label>
            <div className="relative">
              <select
                id={`${searchId}-sort`}
                value={fromSorting(sorting)}
                onChange={(event) => setParam("sort", event.target.value)}
                className="select-menu peer h-10 min-w-40 cursor-pointer rounded-full border border-line bg-paper pr-9 pl-4 text-sm text-ink hover:border-accent focus:border-accent focus:outline-none"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {t(`sortOptions.${option.key}`)}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden
                size={16}
                className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-muted transition-transform peer-open:rotate-180"
              />
            </div>
          </div>
          <fieldset className="flex h-10 items-center rounded-full border border-line bg-paper p-1">
            <legend className="sr-only">{t("view")}</legend>
            <ViewButton
              active={view === "grid"}
              label={t("gridView")}
              onClick={() => setParam("view", "")}
            >
              <LayoutGrid aria-hidden size={16} />
            </ViewButton>
            <ViewButton
              active={view === "table"}
              label={t("tableView")}
              onClick={() => setParam("view", "table")}
            >
              <Rows3 aria-hidden size={16} />
            </ViewButton>
          </fieldset>
        </div>
        <fieldset className="flex flex-wrap gap-2">
          <legend className="sr-only">{t("area")}</legend>
          {areas.map(({ value, Icon }) => (
            <button
              key={value || "all"}
              type="button"
              aria-pressed={area === value}
              onClick={() => setParam("area", value)}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line px-3.5 text-sm transition-colors hover:border-accent hover:bg-accent-soft aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent"
            >
              <Icon aria-hidden size={15} />
              {value ? t(`areas.${value}`) : t("all")}
            </button>
          ))}
        </fieldset>
      </div>

      <p className="mt-4 text-sm text-muted" aria-live="polite">
        {rows.length === projects.length
          ? t("count", { count: projects.length })
          : t("countFiltered", { count: rows.length, total: projects.length })}
        {filtered ? (
          <button
            type="button"
            onClick={() => setParams({ q: "", area: "" })}
            className="ml-3 inline-flex items-center gap-1 text-ink hover:text-accent"
          >
            <X aria-hidden size={14} />
            {t("clearFilters")}
          </button>
        ) : null}
      </p>

      {rows.length === 0 ? (
        <div className="mt-10 rounded-xl border border-dashed border-line px-6 py-12 text-center">
          <p className="font-display text-xl font-semibold">{t("emptyTitle")}</p>
          <p className="mt-2 text-muted">{t("emptyText")}</p>
        </div>
      ) : view === "grid" ? (
        <ul className="mt-6 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map((row, index) => (
            <li key={row.original.slug} className="reveal">
              <ProjectCard
                project={row.original}
                headingLevel="h2"
                // The first card is the largest image on phones, so it is fetched with the page.
                loading={index === 0 ? "preload" : index < 3 ? "eager" : undefined}
                stack={stacks[row.original.slug]}
              />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] text-left">
            <caption className="sr-only">{t("tableCaption")}</caption>
            <thead className="border-b border-line text-sm text-muted">
              <tr>
                {table
                  .getHeaderGroups()[0]
                  .headers.filter((header) => header.column.id !== "search")
                  .map((header) => {
                    const sorted = header.column.getIsSorted();
                    return (
                      <th
                        key={header.id}
                        scope="col"
                        className="py-3 pr-4 font-medium"
                        aria-sort={
                          sorted ? (sorted === "desc" ? "descending" : "ascending") : undefined
                        }
                      >
                        {header.column.getCanSort() ? (
                          <button
                            type="button"
                            onClick={header.column.getToggleSortingHandler()}
                            className="inline-flex items-center gap-1 hover:text-ink"
                          >
                            {t(`columns.${header.column.id as "title" | "year"}`)}
                            {sorted === "asc" ? <ArrowUp aria-hidden size={14} /> : null}
                            {sorted === "desc" ? <ArrowDown aria-hidden size={14} /> : null}
                          </button>
                        ) : (
                          t(
                            `columns.${header.column.id === "areas" ? "area" : (header.column.id as "kind")}`,
                          )
                        )}
                      </th>
                    );
                  })}
                <th scope="col" className="py-3 font-medium">
                  {t("columns.stack")}
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ original: project }) => (
                <tr key={project.slug} className="border-b border-line align-top">
                  <th scope="row" className="py-3 pr-4 font-semibold">
                    <Link href={`/projects/${project.slug}`} className="hover:text-accent">
                      {project.title}
                    </Link>
                  </th>
                  <td className="py-3 pr-4 whitespace-nowrap text-muted">
                    {projectYears(project, tCommon("present"))}
                  </td>
                  <td className="py-3 pr-4 text-muted">
                    {project.areas.map((value) => t(`areas.${value}`)).join(", ")}
                  </td>
                  <td className="py-3 pr-4 text-muted">{t(`kinds.${project.kind}`)}</td>
                  {/* Logos from the small map, not server-rendered badges: those were sent for every row even in grid view. */}
                  <td className="py-3">
                    <ul className="flex flex-wrap gap-1.5">
                      {project.stack.map((item) => (
                        <li key={item} className="tech-tag">
                          {logos[item] ? <LogoMark logo={logos[item]} /> : null}
                          {item}
                        </li>
                      ))}
                    </ul>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function ViewButton({
  active,
  label,
  onClick,
  children,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      aria-label={label}
      title={label}
      className="grid size-8 place-items-center rounded-full text-muted transition-colors hover:text-ink aria-pressed:bg-accent aria-pressed:text-on-accent"
    >
      {children}
    </button>
  );
}
