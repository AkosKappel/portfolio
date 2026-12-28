# Portfolio: agent guide

Personal portfolio and CV of Ákos Kappel at https://akoskappel.dev. Next.js (App Router) with next-intl, Tailwind CSS 4, Biome, Vitest and Playwright, deployed on Vercel. [docs/](docs/README.md) describes the site; read what your task touches:

- structure, rendering, budgets, tests: [ARCHITECTURE.md](docs/ARCHITECTURE.md)
- texts, projects, notes, the CV: [CONTENT.md](docs/CONTENT.md)
- look, themes, motion: [DESIGN.md](docs/DESIGN.md)
- endpoints and the chat's Worker: [API.md](docs/API.md)
- settings, releases, scheduled jobs: [OPERATIONS.md](docs/OPERATIONS.md)
- undoing or questioning a choice: [DECISIONS.md](docs/DECISIONS.md)

## Before writing code

- This Next.js version is newer than most training data. Check `node_modules/next/dist/docs/` before using an API this repository does not already use, and follow its deprecation notices.
- Read the code you change and reuse what exists: helpers in `src/lib/`, components in `src/components/ui/`, styles in `src/app/globals.css`.

## Content and translations

- Every text exists in five languages: `en`, `sk`, `de`, `cs`, `hu`. Page content lives in `src/content/` as `{ en, sk, de, cs, hu }` objects, interface text in `messages/<locale>.json`. Add a key or field to all five, never only to English.
- Write natural text in each language, not word-for-word translations. Address the reader formally (`Sie`, `vy`, `Ön`); the terminal page is the casual exception.
- Copy reads plainly and describes the current state: no bragging numbers, no counts that drift, no update years, no em dashes, absolute dates. AI agents appear as a tool the owner plans, uses and reviews.
- The CV is generated: edit `src/content/` or `src/content/cv.ts`, then run `pnpm cv:tex`. Never edit `latex/main-*.tex` by hand.
- Technology logos come from `src/lib/tech-icons.data.ts` (Simple Icons). Multicolour or missing logos are SVGs in `public/icons/`, listed in `src/lib/tech-icons.ts`.
- Work projects show only what the employer and client allow: no internal names, code, real user data or client details.

## Code

- Pages are rendered statically and work without JavaScript. Keep client components small and load heavy ones only when needed.
- Every page has its own metadata and Open Graph image, is responsive and meets WCAG 2.2 AA. Motion respects `prefers-reduced-motion`.
- Keep the client bundle small: do not import `src/content/site.ts` or other large content modules into client components.
- The chat UI talks to the separate `portfolio-assistant` Worker. A change to its request or response shape needs a matching change there.

## Checks

| Command                    | When                                            |
| -------------------------- | ----------------------------------------------- |
| `pnpm check`               | Format and lint, after the last edit            |
| `pnpm typecheck`           | After code changes                              |
| `pnpm test --maxWorkers=3` | Content, translations, CV output and helpers    |
| `pnpm test:e2e`            | Usually left to CI; one worker when run locally |

To see the chat locally, start the dev server with `NEXT_PUBLIC_ASSISTANT_URL=https://assistant.test` and `NEXT_PUBLIC_TURNSTILE_SITE_KEY=1x00000000000000000000AA`, the values CI uses. Stop every server and browser you start, and delete the screenshots and reports you make.

## Documentation

Update the affected file in `docs/` in the same commit as the change: a new page or feature in `FEATURES.md`, a choice with a reason in `DECISIONS.md`, a bug that teaches something in `BUGS.md`. Keep the files short, link instead of repeating, and leave the README to what a visitor needs.

## Git

- Small, focused commits with imperative messages.
- Work on the long-lived `preview` branch, never on `main`: a push to `main` deploys https://akoskappel.dev without waiting for CI. Pushing `preview` deploys https://preview.akoskappel.dev ([releasing](docs/OPERATIONS.md#releasing)). Promote with `git push origin preview:main` only after the owner has approved that release on the preview.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
