# Architecture

Correct this document in the same commit as the code.

## Overview

```mermaid
flowchart LR
  content["src/content + messages<br/>five languages"]
  content --> build["next build<br/>pages, sitemap, feeds, llms.txt"]
  content --> cv["LaTeX → PDF CV"]
  build --> vercel["Vercel CDN"]
  visitor(["Visitor"]) --> vercel
  vercel -- "contact form" --> resend["Resend"]
  vercel -- "demo status<br/>cached 5 min" --> demos["Live demos"]
  visitor -- "chat" --> worker["Cloudflare Worker<br/>portfolio-assistant"]
  worker -- "reads" --> llms["/llms-full.txt"]
  jobs["Weekly jobs"] -- "activity.json" --> content
```

Everything a visitor reads is built ahead of time. Only the contact form, the demo status and the chat run on request, and the site works without them. The one page that refreshes after a build is `/assistant`: its test results are fetched again once a day.

## Code layout

```text
messages/        interface text, one file per language
src/
  app/[locale]/  pages and their preview images
  app/           sitemap, robots, feeds and Markdown for machines, API route
  components/    one folder per area; ui/ holds the shared parts
  content/       typed content, notes, activity data
  i18n/          languages, navigation and request config for next-intl
  lib/           logic without a UI, with its unit tests beside it
  proxy.ts       language routing
test/e2e/        Playwright tests
latex/           generated CV source, shared style
scripts/         CV build, activity data
```

## Rendering

- Pages are React Server Components, rendered at build time in every language.
- Client components are small and get only the text and data they show. Large ones (command palette, lightbox, chat panel) load on first use.
- Client components must not import `src/content/site.ts` or other large content modules: everything would end up in the bundle.
- `/projects` reads its filters from the URL with `useSyncExternalStore`, so the page hydrates instead of rendering twice.
- Files with an extension, such as `/projects/<slug>.md`, skip the language routing.

## Languages

English lives at `/`, the others at `/sk`, `/de`, `/cs` and `/hu`. Every page has a canonical URL and `hreflang` links. Notes are English in every version, so their canonical URL is the English one.

## Where state lives

| State                                            | Place                                          |
| ------------------------------------------------ | ---------------------------------------------- |
| Content and interface text                       | Repository                                     |
| Search, filters, sorting and view of the archive | URL                                            |
| Mode and the chosen theme for each               | `localStorage`, applied before the first paint |
| Chats, terminal history and settings             | `localStorage`                                 |
| Which chat a tab shows                           | `sessionStorage`                               |
| Contact form limit                               | Memory of each server instance                 |

## Performance

CI fails when a tested page breaks one of these budgets (`lighthouserc.json`, `lighthouserc.mobile.json`):

| Budget                             | Limit  |
| ---------------------------------- | ------ |
| Performance, desktop and mobile    | 90     |
| Accessibility, best practices, SEO | 100    |
| Compressed JavaScript per page     | 320 KB |

- Technology logos come from one cached sprite, `/tech-icons.svg`.
- Next.js ships the client components of the layout and the 404 page with every page, so both stay small.
- `pnpm analyze` shows what is in the bundle.

## Security

- `next.config.ts` sets a content security policy and the other headers. The Worker and Turnstile are allowed only when the chat is on.
- Scripts need `'unsafe-inline'`: static pages cannot carry a nonce per request.
- The contact form has a schema shared by browser and server, a hidden field for bots and a limit of five messages per address in ten minutes. The limit counts per server instance, so it does not stop a distributed flood.
- Chat answers and notes never become raw HTML from outside: answers are parsed into data, HTML in notes is shown as text.

## Tests

| Kind                | Covers                                                                                                                   |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Vitest              | Helpers in `src/lib`; content: slugs, images, links, dates, all five languages, logos; whether the CV source is current  |
| Playwright with axe | Pages in light and dark on desktop and phone, every theme, and the main journeys. The chat runs against a stubbed Worker |
| Lighthouse CI       | The [budgets](#performance), median of three runs                                                                        |
| `pnpm check:links`  | Every external link; weekly and only as a warning, because other sites go down on their own schedule                     |

How to run them: [OPERATIONS.md](OPERATIONS.md#commands).
