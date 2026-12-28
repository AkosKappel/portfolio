# Portfolio

[![CI](https://github.com/AkosKappel/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/AkosKappel/portfolio/actions/workflows/ci.yml)
[![Coverage](https://codecov.io/gh/AkosKappel/portfolio/graph/badge.svg)](https://codecov.io/gh/AkosKappel/portfolio)
[![Live site](https://img.shields.io/badge/live-akoskappel.dev-1f3a5f)](https://akoskappel.dev)
![Next.js 16](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)
![React 19](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-7-3178c6?logo=typescript&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss&logoColor=white)

Personal website of Ákos Kappel, full-stack software engineer: projects and work with case studies, experience, skills, technical notes and a CV, in English, Slovak, German, Czech and Hungarian.

**Live:** https://akoskappel.dev · **CV:** [web](https://akoskappel.dev/cv) · [PDF](https://akoskappel.dev/cv/pdf)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/home-dark.webp">
  <img src="docs/images/home-light.webp" alt="Home page with portrait, headline and links to the projects, CV and contact">
</picture>

## Features

- **Case studies** of personal and work projects: decisions and lessons, architecture, measured timings that replay at real speed, galleries, and a slider between the old and the new version
- **Projects archive** with search that forgives typing errors, filters, sorting and a table view, all kept in the URL
- **Chat** that answers questions about my work from the site's own content, names its sources and can compare a job description with the portfolio
- **Command palette** (Ctrl K or ⌘K) that opens any page, project or section
- **Activity page** with one calendar of personal and work contributions
- **Live status** of every deployed demo on its project page
- **Notes** with an RSS feed, and Markdown versions of notes and projects for AI assistants
- **CV** as a web page and as a PDF, generated from the same content as the site
- **A terminal** at `/terminal` that browses the site from a command line
- **Five languages**, light and dark mode with five themes each, and transitions between pages
- **For everyone:** WCAG 2.2 AA, checked in CI on desktop and phone, and readable without JavaScript

Each feature in detail: [docs/FEATURES.md](docs/FEATURES.md).

## Screenshots

| Case study                                                      | Projects archive                                            | CV                              | Mobile                                                        |
| --------------------------------------------------------------- | ----------------------------------------------------------- | ------------------------------- | ------------------------------------------------------------- |
| ![Modern Fashion Store case study](docs/images/case-study.webp) | ![Projects archive in table view](docs/images/archive.webp) | ![CV page](docs/images/cv.webp) | ![Home page on a phone in dark mode](docs/images/mobile.webp) |

## Stack

- Next.js 16 (App Router), React 19 and TypeScript, with next-intl for the languages
- Tailwind CSS 4 with design tokens, Lucide and Simple Icons
- TanStack Table with match-sorter for the archive, TanStack Form with Zod for the contact form
- Biome, Vitest, Playwright with axe, and Lighthouse CI
- Vercel for hosting, Resend for e-mail, and a separate [Cloudflare Worker](https://github.com/AkosKappel/portfolio-assistant) for the chat

## How it works

- **Built ahead of time.** Every page is rendered at build time in every language. Only the contact form, the demo status and the chat run on request, and the site works without them.
- **One source for every text.** Pages, CV, search, feeds and the chat's knowledge come from typed content in `src/content/`. Tests find missing translations, broken images and an outdated CV.
- **Budgets instead of good intentions.** CI fails when a tested page drops below 90 for performance, below 100 for accessibility, best practices or SEO, or ships more than 320 KB of JavaScript.

More in [Architecture](docs/ARCHITECTURE.md) and [Decisions](docs/DECISIONS.md). What went wrong along the way is in [Bugs](docs/BUGS.md#fixed).

## Run it locally

Needs Node.js 24 and pnpm (through Corepack). No environment variables are needed.

```bash
git clone https://github.com/AkosKappel/portfolio.git && cd portfolio
corepack enable
pnpm install
pnpm dev
```

The site opens at http://localhost:3000.

| Command                            | Does                                              |
| ---------------------------------- | ------------------------------------------------- |
| `pnpm check`                       | Format and lint (Biome)                           |
| `pnpm typecheck`                   | TypeScript                                        |
| `pnpm test`                        | Unit and content tests (Vitest)                   |
| `pnpm build`, then `pnpm test:e2e` | Browser and accessibility tests (Playwright, axe) |

All commands, settings and the release steps: [docs/OPERATIONS.md](docs/OPERATIONS.md).

## Built with AI agents

I build this site with AI coding agents as a tool: I plan the work, the agent drafts it, and I review the result. [How that works](docs/AI-WORKFLOW.md).

## Documentation

[docs/](docs/README.md) holds the specification, architecture, design, content guide, decisions and operations. [AGENTS.md](AGENTS.md) has the working rules of the repository.

## License

The code is released under the [MIT License](LICENSE). It does not cover my personal content: the photo, the CV (PDFs, page images and LaTeX sources), the texts about me and my work in `src/content/` and `messages/`, and the project screenshots and videos. Please replace these with your own if you reuse the site. Technology logos belong to their respective owners.
