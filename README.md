# Portfolio

[![CI](https://github.com/AkosKappel/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/AkosKappel/portfolio/actions/workflows/ci.yml)
[![Coverage](https://codecov.io/gh/AkosKappel/portfolio/graph/badge.svg)](https://codecov.io/gh/AkosKappel/portfolio)
[![Live site](https://img.shields.io/badge/live-akoskappel.dev-1f3a5f)](https://akoskappel.dev)
![Next.js 16](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)
![React 19](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-7-3178c6?logo=typescript&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss&logoColor=white)

Personal website of Ákos Kappel, full-stack software engineer: projects and work projects with case studies, experience, skills, education and contact in English, Slovak, German, Czech and Hungarian, with a PDF CV in English and Slovak.

**Live:** https://akoskappel.dev · **CV:** [web](https://akoskappel.dev/cv) · [PDF](https://akoskappel.dev/cv/pdf)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/home-dark.webp">
  <img src=".github/readme/home-light.webp" alt="Home page with portrait, headline and the stack I build with">
</picture>

## Features

- Every page statically generated in English, Slovak, German, Czech and Hungarian, with `hreflang`, a localized sitemap, structured data and a generated link preview per page
- Case studies with key decisions and lessons learned, architecture diagrams, galleries in an accessible lightbox, what changed in each rebuild and a slider that compares the old and new version, with the design issues each rebuild solved
- Work case studies at `/projects/<id>` for selected jobs, listed on the projects page under a Work filter: quick facts, a module map or architecture chain, measured timings that replay at real speed, and key decisions, written without internal names or client data
- Projects archive with fuzzy search, filters, sorting, grid and table views, all kept in the URL
- Command palette (Ctrl+K or ⌘K, or the search button) to jump to any page, project or section, switch theme or language and copy the e-mail; it loads on first use
- A `/terminal` page that browses the same content from a command line (`help`, `whoami`, `ls projects`, `open <name>`), with Tab completion and history
- Live status of every deployed demo (home server, Vercel, GitHub Pages) on its project page, checked by a route handler whose answer the CDN caches for five minutes
- Light and dark mode with five themes each, without a flash, view transitions between pages and from a project card into its case study, scroll-driven reveals in CSS, and a stat row on the home page whose numbers come from the content and count up in CSS as it scrolls into view
- A WebGL2 particle background that reacts to the pointer, and a colophon page on how the site is built, with an accessibility statement
- An activity page with one contribution calendar across personal and work GitHub and GitLab activity, with filters, streaks, breakdowns by type and source, commit times and languages per year, refreshed weekly by a workflow
- Technical notes at `/notes` from Markdown files, with an RSS feed, a Markdown version of each note and article structured data
- A `/uses` page with my development setup, editor and agents, terminal tools, home server and hosting
- Contact form with a shared Zod schema, honeypot and rate limit, sent from a Server Action
- CV as an HTML page with print styles and as a shareable PDF viewer
- WCAG 2.2 AA: axe checks every page in both themes on desktop and mobile; Lighthouse CI keeps performance, accessibility, best practices and SEO budgets

## Screenshots

| Case study                                                         | Projects archive                                               | CV                                 | Mobile                                                           |
| ------------------------------------------------------------------ | -------------------------------------------------------------- | ---------------------------------- | ---------------------------------------------------------------- |
| ![Modern Fashion Store case study](.github/readme/case-study.webp) | ![Projects archive in table view](.github/readme/archive.webp) | ![HTML CV](.github/readme/cv.webp) | ![Home page on a phone in dark mode](.github/readme/mobile.webp) |

## Stack

- Next.js 16 (App Router, every page statically generated), React 19, TypeScript
- Tailwind CSS 4 with design tokens in `src/app/globals.css`, light and dark themes
- next-intl for English (at `/`) and Slovak, German, Czech and Hungarian (at `/sk`, `/de`, `/cs`, `/hu`), with `hreflang` links and a localized sitemap
- Simple Icons for technology logos, lucide for UI icons
- TanStack Table and match-sorter for the projects archive (fuzzy search, filters and sorting kept in the URL)
- TanStack Form with a shared Zod schema for the contact form, sent from a Server Action through Resend
- React `ViewTransition` for route and image transitions
- Biome for linting and formatting, Vitest for content checks, Playwright with axe for end-to-end and accessibility tests, Lighthouse CI

## Architecture

```mermaid
flowchart LR
  content["src/content + messages<br/>typed content in 5 languages"]
  content --> build["next build<br/>static pages, sitemap, llms.txt"]
  content --> cv["cv-latex.ts → LaTeX → PDF CV"]
  build --> vercel["Vercel CDN"]
  visitor(["Visitor"]) --> vercel
  vercel -- "contact form<br/>(Server Action)" --> resend["Resend API"]
  vercel -- "/api/demo-status<br/>(cached 5 min)" --> demos["Deployed demos<br/>home server, Vercel, Pages"]
  visitor -- "chat (on first open)" --> worker["Cloudflare Worker<br/>portfolio-assistant"]
  worker -- "reads" --> llms["/llms-full.txt"]
  activity["Weekly jobs<br/>GitHub Action + home-server timer"] -- "commit activity.json" --> content
```

Everything a visitor reads is built ahead of time from `src/content/`. The only runtime parts are the contact form, the demo status check and the chat, and the site works without any of them.

## Run it locally

Takes about five minutes with Node 24 (see `.nvmrc`). pnpm 12 is pinned in `package.json` and comes through Corepack.

```bash
git clone https://github.com/AkosKappel/portfolio.git && cd portfolio
corepack enable
pnpm install
pnpm dev
```

Open http://localhost:3000. No environment variables are needed: without them the contact form answers with an error that points to the e-mail address, and the chat stays hidden. To check a change the way CI does:

```bash
pnpm lint && pnpm typecheck && pnpm test
pnpm build && pnpm test:e2e
```

| Script                                              | What it does                                                                                                   |
| --------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `pnpm lint`                                         | Biome lint and format check                                                                                    |
| `pnpm check`                                        | Biome with safe fixes applied                                                                                  |
| `pnpm typecheck`                                    | TypeScript                                                                                                     |
| `pnpm test`                                         | Vitest content and helper tests                                                                                |
| `pnpm test:coverage`                                | The same tests with coverage of `src/lib` (the badge above); pages and components are covered by Playwright    |
| `pnpm check:links`                                  | Requests every external link in `src/content/` (projects, demos, profiles, theses); also runs weekly on GitHub |
| `pnpm build`                                        | Production build                                                                                               |
| `pnpm analyze`                                      | Turbopack bundle analyzer in the browser (per route, client and server)                                        |
| `pnpm test:e2e`                                     | Playwright against the production build (run `pnpm build` first)                                               |
| `pnpm activity`                                     | Refreshes `src/content/activity.json` for the activity page (see below)                                        |
| `pnpm lighthouse`                                   | Lighthouse CI against the production build, with a 320 KB budget for compressed JavaScript per page            |
| `pnpm lighthouse --config=lighthouserc.mobile.json` | Mobile Lighthouse (throttled phone), with a performance budget of 90                                           |

GitHub Actions runs the checks above (lint, types, unit, end-to-end with axe, Lighthouse) on every push and pull request. Vercel builds and deploys `main` to production, and every other branch and pull request to its own preview URL (linked from the pull request, behind Vercel login and marked `noindex`).

Changes reach the live site in two steps:

1. Push to the long-lived `preview` branch. Vercel deploys it to https://preview.akoskappel.dev, with the same environment variables as production (`RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `NEXT_PUBLIC_ASSISTANT_URL`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY` are set for Preview too), and CI runs on the push.
2. Once it looks right there, fast-forward `main` to it (`git push origin preview:main`), which deploys https://akoskappel.dev.

Like every preview, `preview.akoskappel.dev` is behind Vercel login (Standard Deployment Protection), so search engines cannot reach it. The chat works there because the `portfolio-assistant` Worker lists the preview origin in `ALLOWED_ORIGINS`; the contact form sends real e-mail.

## How I use AI coding tools

I build this site with AI coding agents (Claude Code) as a tool. I plan the work, the agent drafts it, and I review every change before it is committed. What keeps that reliable is the setup around the agent, not the model:

- **Instructions:** a workspace `AGENTS.md` sets the rules for every project (scope, git, writing style, limits of the home server the agents run on), and this repository's `AGENTS.md` adds its own, for example to read the bundled Next.js 16 docs first, since the APIs changed after most models were trained.
- **State:** a backlog (kept out of git) with one item per change and dated notes of what was done and decided, plus the git history, so the next session picks up where the last one stopped.
- **Verification:** generated code passes the same gates as mine. Vitest checks content, translations and helpers, and fails when the generated CV LaTeX is out of date. Biome and strict TypeScript run on every change. Playwright runs every page in both themes on desktop and mobile with axe, and Lighthouse CI fails a page over its performance, accessibility, SEO or JavaScript budget.
- **Scope:** one backlog item at a time, one focused commit per item, no drive-by refactors and no new dependency without a clear need. An item is done when the checks pass and I have seen it working in the app.
- **Session end:** the agent stops the servers and browsers it started, removes its scratch files and branches, and reports what is left. I push and deploy myself.

## What went wrong and how I fixed it

- **Slow on phones.** Desktop Lighthouse was fine, mobile was not: most of the time went into React parsing and rendering the server payload after load. `/projects` repeated each technology logo's SVG paths up to three times per page and re-rendered the whole archive on the client because it read the query string. Logos now come from one cached `/tech-icons.svg` sprite through `<use>`, and the archive reads the query string with `useSyncExternalStore`, so it hydrates instead of rendering twice. CI now enforces a mobile performance budget, so a regression fails the pull request.
- **Animations that hid content.** The old entrance animations (framer-motion) left sections invisible in headless browsers and without JavaScript. They became CSS scroll-driven reveals that do nothing where scroll timelines are missing. The first version faded cards in, and axe flagged a half-faded card at the screen edge for low contrast, so the reveal now only rises and scales.
- **Dead demo links.** When a cloud VM went down, several project demos linked to nothing and nobody noticed for a while. `pnpm check:links` now requests every external link in the content, and a weekly workflow runs it. It warns instead of failing, because a third-party site being down should not block a deploy.
- **JavaScript on every page.** The JavaScript budget caught pages growing after the 404 card and the chat button were added: Next.js ships the client components of the layout and the not-found boundary with every page, even when they do not render. The chat button stays small and the panel and Turnstile load only when a visitor opens the chat. The budget was raised once, on purpose, after checking where the bytes came from.

## Contact form

The form on `/contact` sends e-mail through the [Resend](https://resend.com) HTTP API from a Server Action. Set these environment variables in Vercel (or `.env.local`):

| Variable             | Required | Default                                                                                                                           |
| -------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `RESEND_API_KEY`     | yes      | none; without it the form answers with an error and points to the e-mail address                                                  |
| `CONTACT_TO_EMAIL`   | no       | the address in `src/content/site.ts`                                                                                              |
| `CONTACT_FROM_EMAIL` | no       | `Portfolio <onboarding@resend.dev>`, which only delivers to the Resend account owner; set a sender on a verified domain otherwise |

Spam protection: a hidden honeypot field and at most five messages per IP address in ten minutes (counted per server instance).

## Chat assistant

A floating "Ask about me" button opens a chat that answers questions from `/llms-full.txt` and, for a project or work case study, from the full Markdown version of its page (`/projects/<slug>.md`, linked from `/llms.txt`). The answers come from a Cloudflare Worker in the separate [`portfolio-assistant` repository](https://github.com/AkosKappel/portfolio-assistant), which also documents the models, limits and privacy rules. The panel and Cloudflare Turnstile load only when a visitor first opens the chat. Answers end with follow-up questions as buttons, link the site's own pages (opened in the same tab and language), and can be copied, rated (thumbs up or down, sent to the Worker with the model name only) or stopped while they stream. The conversation stays in `sessionStorage` until the tab is closed. Where the browser supports speech recognition, a microphone button fills the question by voice. `/assistant` (linked from the footer and the chat) explains how the chat works and shows the latest weekly eval results, fetched from the Worker's `GET /evals` once a day; without the Worker it says the results are unavailable.

The chat stays hidden until both variables are set (in Vercel or `.env.local`); the Content Security Policy then also allows the Worker and Turnstile:

| Variable                         | Value                                                                                                          |
| -------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_ASSISTANT_URL`      | The Worker's URL, e.g. `https://ai.akoskappel.dev`, or `http://localhost:8787` for a local `wrangler dev`      |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | The Turnstile widget's site key; locally Cloudflare's test key `1x00000000000000000000AA`, which always passes |

`src/lib/assistant.ts` holds the parts with logic (history trimming to the Worker's limits, error mapping and the small Markdown subset answers use), covered by unit tests. `test/e2e/assistant.spec.ts` checks the panel with a stubbed Worker and Turnstile; it runs when the build has the chat on, as in CI's e2e job (`NEXT_PUBLIC_ASSISTANT_URL=https://assistant.test pnpm build`, then `pnpm test:e2e` with the same variables).

## Activity

`/activity` renders `src/content/activity.json`, which `pnpm activity` (`scripts/activity.mts`) writes from:

- GitHub GraphQL: commits, pull requests, reviews, issues and new repositories. Uses `GITHUB_TOKEN` or the `gh` CLI login.
- GitLab events API on gitlab.com (`GITLAB_TOKEN`) and the IGT instance (`IGT_GITLAB_TOKEN`), both with the `read_api` scope: merge requests, approvals, issues and comments. GitLab keeps events for three years.
- Work repositories checked out next to this project (`../IGT-systems`, `../Svarba`, `../SoftPoint`): commits by author, each counted once even after a rebase.

Besides daily counts, it stores commits per weekday and hour (from GitHub and the work repositories, in Central European time) and each year's languages: lines changed per language for work repositories, the repository's languages for GitHub.

The file is public, so it holds only counts, never repository or project names. A collector without its token or repository folder is skipped and its source keeps the previous data, so jobs without access stay in the history. The work sources need the VPN and the local clones, so CI cannot refresh them. On the home server a systemd user timer does: every Monday at 08:00 (after the workflow) `scripts/refresh-activity.sh` fetches the IGT clones, runs `pnpm activity`, commits only the JSON and pushes it. It skips the run when `main` has unpushed commits or the JSON has local edits, so it never pushes other work. Install it once (lingering lets it run without a login session):

```bash
systemctl --user link ~/projects/portfolio/scripts/systemd/portfolio-activity.{service,timer}
systemctl --user enable --now portfolio-activity.timer
loginctl enable-linger
```

`journalctl --user -u portfolio-activity` shows the last runs; `systemctl --user start portfolio-activity` runs it now.

The `Activity` workflow refreshes the personal sources every Monday and commits the JSON, which Vercel then deploys. It needs two repository secrets: `ACTIVITY_GITHUB_TOKEN` (a classic token with `read:user` and `repo`, so private contributions count) and `ACTIVITY_GITLAB_TOKEN` (a gitlab.com token with read access to events).

## Structure

```text
messages/       UI text per language (en.json, sk.json, de.json, cs.json, hu.json)
src/
  app/[locale]/ pages, rendered statically for every language
  app/          sitemap, robots, icons and Open Graph image
  components/   layout (header, footer, theme, language), projects, ui
  content/      typed site content with text in every language
  i18n/         routing, navigation and request config for next-intl
  lib/          small helpers (dates, metadata, technology logos)
test/e2e/       Playwright tests
latex/          CV source (English and Slovak)
scripts/        CV build (PDFs and page images)
.github/        CI, weekly link check, Dependabot, README screenshots
```

## Editing content

Page content lives in `src/content/` with every text in each language (`{ en, sk, de, cs, hu }`), and interface text lives in `messages/`. `src/content/content.test.ts` checks slugs, image paths, links, dates, missing translations and that all message files have the same keys.

Technology names in `stack` and `skills` get a logo when they are listed in `src/lib/tech-icons.ts`, and a link to their official site from the `url` next to each logo (or `techLinks`) in `src/lib/tech-icons.data.ts`.

### Adding a project

1. Take a screenshot at 1600 px width (16:10 works best on cards), convert it to WebP and save it as `public/images/projects/<slug>.webp`:

   ```bash
   magick screenshot.png -resize '1600x>' -quality 80 public/images/projects/<slug>.webp
   ```

2. Create `src/content/projects/<slug>.ts` and add it to the list in `src/content/projects/index.ts` (its position is the "Recommended" order): `slug`, `title`, a one-sentence `summary`, `description` paragraphs, `kind`, `areas`, `year`, `stack`, links and `image` with its real width and height. Use `until` for the last year of work (e.g. the year of a rebuild), optional `decisions` and `lessons` for the case study, and set `featured` to show it on the home page.
3. Write every text field in every language (`en`, `sk`, `de`, `cs`, `hu`), then run `pnpm test`. The card, case-study page, sitemap entry, search and filters follow from the entry.

Projects without a screenshot get a generated placeholder.

### Adding a work case study

Add an entry to `src/content/case-studies.ts` whose `id` matches a work item in `src/content/experience.ts`. Name, role, team and stack come from that item; the entry adds the `summary`, `facts`, `description`, `contributions` and `decisions`, and optionally `modules`, `architecture`, `measurements`, `lessons` and a `gallery`. Add `year` (and `until` once it ends) and an `image` for the card; without one the card shows a placeholder. Set `title` when the item's name is too generic for a project title, and `areas` when the work is not web. The project page at `/projects/<id>`, its card under the Work filter, its link on `/experience` and the home page, the sitemap entry, the `llms.txt` line and the Markdown version at `/projects/<id>.md` follow from the entry. Show only what the employer and client allow: no internal names, code or real user data.

### Adding a note

Create `src/content/notes/<slug>.md` with a front matter block (`title`, a one-sentence `summary`, `date` as `YYYY-MM-DD`, comma-separated `tags`, `draft: true` and optionally `project` with the slug of the project it is about, so the two pages link to each other) and the body in Markdown, starting at `##`. Raw HTML in a note is shown as text. Drafts appear in development and on preview deployments with a "Draft" mark; set `draft: false` to publish one on https://akoskappel.dev. The list, the page, the feed at `/notes/rss.xml`, the sitemap entry, the `llms.txt` line and the Markdown version at `/notes/<slug>.md` follow from the file. Notes are written in English only: the page exists in every language with translated interface text, and its canonical URL is the English one.

## CV

The PDF CV is generated from the same content as the site: contacts, jobs, skills, languages, degrees and project links come from `src/content/`, and the short wording that only the CV uses (profile, condensed bullets, project one-liners) lives in `src/content/cv.ts`. `src/lib/cv-latex.ts` renders it into `latex/main-english.tex` and `latex/main-slovak.tex`, plus `-nophoto` versions without the portrait for countries and applicant tracking systems where photos are uncommon (A4, one page, shared layout in `cv-style.tex`). Do not edit these files by hand: `pnpm cv:tex` rewrites them, and `pnpm test` fails when they are out of date.

Generate the LaTeX, build the PDFs (with and without the photo), copy them to `public/` and render the page images for the viewer (needs `latexmk`, `pdftoppm` and ImageMagick):

```bash
./scripts/build-cv.sh
```

If the page count changes, update `pages` in `site.cv` (`src/content/site.ts`); `pnpm test` fails until it matches the rendered images.

The public CV contains no birth date or street address. Two pages show it:

- `/cv` renders the same content as HTML from `src/content/`, with print styles.
- `/cv/pdf` (and `/sk/cv/pdf`) shows the PDF itself, for sharing a link instead of a file. Desktop browsers get their built-in PDF viewer; phones and tablets get the page images.

## License

The code is released under the [MIT License](LICENSE). It does not cover my personal content: the photo, the CV (PDFs, page images and LaTeX sources), the texts about me and my work in `src/content/` and `messages/`, and the project screenshots and videos. Please replace these with your own if you reuse the site. Technology logos belong to their respective owners.
