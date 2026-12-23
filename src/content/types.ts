import type { Locale } from "@/i18n/routing";

/** Text in every language the site supports. */
export type Text = Record<Locale, string>;

export function pick(text: Text, locale: Locale) {
  return text[locale];
}

export type ProjectKind = "personal" | "university" | "team" | "work";
export type ProjectArea =
  "web" | "ai" | "math" | "games" | "infrastructure" | "challenges" | "work";

export type Figure = {
  /** Image, or the poster frame when the figure is a video. */
  src: string;
  /** MP4 video played in the lightbox. */
  video?: string;
  width: number;
  height: number;
  alt: Text;
  caption: Text;
};

export type Project = {
  slug: string;
  title: string;
  /** One sentence for cards and link previews. */
  summary: Text;
  /** Paragraphs for the project page. */
  description: Text[];
  highlights?: Text[];
  /** Things a visitor can try in the live demo. */
  features?: Text[];
  /** Engineering details: architecture, testing, deployment. */
  technical?: Text[];
  /** Case study: the choices that shaped the project, each with its alternative and its cost. */
  decisions?: { title: Text; text: Text }[];
  /** Case study: what went wrong or was redone, and what I do differently since. */
  lessons?: Text[];
  /** What the later rebuild changed, one entry per change. */
  changelog?: Text[];
  /** Main framework versions, e.g. "Phoenix 1.8". */
  versions?: string[];
  kind: ProjectKind;
  /** Filters the project appears under; the first is shown in the table. */
  areas: ProjectArea[];
  /** First year of work. */
  year: number;
  /** Last year of work, when the project ran over several years or was rebuilt. */
  until?: number;
  role?: Text;
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  /** The live demo runs on the home server, so the project page warns that it may be offline. */
  selfHosted?: boolean;
  /** Published paper or thesis, e.g. its record in the Central Register of Theses. */
  paperUrl?: string;
  /** Home page of the event or service the project is built for. */
  websiteUrl?: string;
  /** Public uptime page of what the project runs. */
  statusUrl?: string;
  image?: { src: string; width: number; height: number; alt: Text };
  /** 16:10 screenshot from before the rebuild, compared with the current one in a slider. */
  before?: {
    src: string;
    width: number;
    height: number;
    alt: Text;
    /** `src` of the gallery screenshot of the same page, when the cover shows another one. */
    comparedTo?: string;
    /** What the rebuild made better for visitors, shown below the slider. */
    improvements: { area: "ux" | "accessibility" | "seo" | "speed"; text: Text }[];
  };
  /** Request path from the visitor to the data, drawn as a chain of boxes. */
  architecture?: { name: Text; detail: Text }[];
  /** More screenshots, diagrams and results for the project page. */
  gallery?: Figure[];
  featured?: boolean;
};

/** The fields cards and the archive need; keeps the client payload small. */
export type ProjectSummary = Pick<
  Project,
  "slug" | "title" | "summary" | "kind" | "areas" | "year" | "until" | "stack" | "image"
>;

export function toSummary({
  slug,
  title,
  summary,
  kind,
  areas,
  year,
  until,
  stack,
  image,
}: Project): ProjectSummary {
  return { slug, title, summary, kind, areas, year, until, stack, image };
}

export type WorkItem = {
  /** Anchor on the experience page. */
  id: string;
  name: Text;
  url?: string;
  context: Text;
  /** What I owned or achieved, in one line. The home page shows it under the project. */
  role: Text;
  /** Developers on the project, me included. */
  team?: number;
  highlights: Text[];
  stack: string[];
};

export type ModulePart = "main" | "large" | "features" | "small";

/** A work project, shown at /projects/{id} like the others. Name, role, team and stack come from its WorkItem. */
export type CaseStudy = {
  /** The id of the WorkItem it describes. */
  id: string;
  /** One sentence for link previews and search results. */
  summary: Text;
  description: Text[];
  /** Short facts shown as chips under the summary: dates, platforms, scale. */
  facts: Text[];
  contributions: Text[];
  /** Every module of a modular product, with my part in it. */
  modules?: { name: Text; part: ModulePart }[];
  /** How the parts connect, drawn as a chain of boxes like the project architecture. */
  architecture?: { name: Text; detail: Text }[];
  decisions: { title: Text; text: Text }[];
  lessons?: Text[];
  /** Project title when the work item's name is too generic on its own, such as "REST API". */
  title?: string;
  /** Filters on the projects page besides "work"; "web" when left out. */
  areas?: ProjectArea[];
  /** First and last year of work, for the projects page; no `until` while it continues. */
  year: number;
  until?: number;
  /** Card image on the projects page. */
  image?: Project["image"];
  /** Optimization steps in order, each with timings before and after it, drawn as paired bars. */
  measurements?: {
    lead: Text;
    steps: {
      title: Text;
      /** `YYYY-MM` the step was made. */
      date: string;
      text: Text;
      /** Median milliseconds and database calls (queries and commands) before and after. */
      rows: { label: Text; ms: [number, number]; queries: [number, number] }[];
    }[];
    note: Text;
  };
  gallery?: Figure[];
};

export type Job = {
  /** Anchor on the experience page. */
  id: string;
  role: string;
  company: string;
  companyNote?: Text;
  location: Text;
  start: string;
  end?: string;
  summary: Text;
  items: WorkItem[];
};

export type Degree = {
  /** Anchor on the education page. */
  id: string;
  degree: Text;
  field: Text;
  start: number;
  end: number;
  description: Text;
  /** `url` is the project page or repository, `recordUrl` the full text in CRZP. */
  thesis: { title: Text; url?: string; recordUrl?: string };
};

export type SkillGroup = {
  /** Anchor on the skills page. */
  id: string;
  name: Text;
  description: Text;
  skills: string[];
};

/** One stage of the "From idea to production" section on the home page. */
export type WorkflowStep = {
  id: "define" | "plan" | "build" | "test" | "ship" | "run";
  title: Text;
  text: Text;
};
