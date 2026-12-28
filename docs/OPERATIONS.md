# Operations

## Local setup

Node.js 24 (`.nvmrc`) and pnpm, whose version is pinned in `package.json` and comes through Corepack:

```bash
corepack enable
pnpm install
pnpm dev
```

It runs without any [settings](#settings): the contact form then answers with an error that names the e-mail address, and the chat is hidden.

## Commands

| Command                              | Does                                                                        |
| ------------------------------------ | --------------------------------------------------------------------------- |
| `pnpm check`                         | Formats and lints, with safe fixes. `pnpm lint` only checks                 |
| `pnpm typecheck`                     | TypeScript                                                                  |
| `pnpm test`                          | Unit and content tests. `pnpm test:coverage` adds the coverage of `src/lib` |
| `pnpm build`, then `pnpm test:e2e`   | Browser and accessibility tests on the production build                     |
| `pnpm build`, then `pnpm lighthouse` | Desktop budgets. Add `--config=lighthouserc.mobile.json` for the phone      |
| `pnpm analyze`                       | What the JavaScript bundle holds                                            |
| `pnpm check:links`                   | Requests every external link                                                |
| `pnpm cv:tex`                        | Writes the CV source ([the CV](CONTENT.md#the-cv))                          |
| `pnpm activity`                      | Refreshes the [activity data](#activity-data)                               |

The browser tests of the chat run only when the chat is on, as in CI. Set both variables for the build and for the tests:

```bash
export NEXT_PUBLIC_ASSISTANT_URL=https://assistant.test NEXT_PUBLIC_TURNSTILE_SITE_KEY=1x00000000000000000000AA
```

## Settings

In Vercel, for Production and Preview, or in `.env.local`. All are optional.

| Variable                         | For                                                                                |
| -------------------------------- | ---------------------------------------------------------------------------------- |
| `RESEND_API_KEY`                 | Sending the contact form                                                           |
| `CONTACT_FROM_EMAIL`             | Sender on a verified domain. Without it, Resend delivers only to the account owner |
| `CONTACT_TO_EMAIL`               | Recipient, when it is not the address on the site                                  |
| `NEXT_PUBLIC_ASSISTANT_URL`      | Address of the chat's Worker, or `http://localhost:8787` for a local one           |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Bot check of the chat. The key above is Cloudflare's test key and always passes    |
| `NEXT_PUBLIC_SITE_URL`           | Another address than `https://akoskappel.dev`                                      |

## Hosting

Vercel builds every push.

| Branch    | Address                                                                                             |
| --------- | --------------------------------------------------------------------------------------------------- |
| `main`    | <https://akoskappel.dev>                                                                            |
| `preview` | <https://preview.akoskappel.dev>, behind Vercel login. The contact form sends real e-mail there too |
| Any other | An address of its own, behind Vercel login                                                          |

## Releasing

A push to `main` goes live without waiting for CI, so every release passes through `preview`:

1. Push to `preview`. Vercel deploys it and CI runs.
2. When CI is green and the owner has approved the preview:

   ```bash
   git push origin preview:main
   ```

This works only when `main` has nothing that `preview` lacks. The weekly job commits activity data to `main`, so merge `origin/main` into `preview` first when it has.

## Continuous integration

| Workflow                                      | Runs                                          | Does                                                 |
| --------------------------------------------- | --------------------------------------------- | ---------------------------------------------------- |
| [CI](../.github/workflows/ci.yml)             | Pushes to `main` and `preview`, pull requests | Lint, types, unit, browser and Lighthouse checks     |
| [Activity](../.github/workflows/activity.yml) | Mondays                                       | Refreshes personal activity and commits it to `main` |
| [Links](../.github/workflows/links.yml)       | Mondays                                       | Checks external links, only warns                    |
| [IndexNow](../.github/workflows/indexnow.yml) | After a production deployment                 | Sends the sitemap's addresses to search engines      |

Dependabot proposes updates of packages every week and of actions every month.

## Activity data

`pnpm activity` writes `src/content/activity.json`. The file is public, so it holds only counts, never names of repositories or projects. A source without its token or folder keeps its previous data.

| Source                                   | Needs                                                           | Refreshed by                                                                                |
| ---------------------------------------- | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| GitHub                                   | `GITHUB_TOKEN` or the `gh` login                                | GitHub Actions, with the secret `ACTIVITY_GITHUB_TOKEN` (`read:user`, `repo`)               |
| gitlab.com                               | `GITLAB_TOKEN` (`read_api`)                                     | GitHub Actions, with the secret `ACTIVITY_GITLAB_TOKEN`                                     |
| Work repositories and the company GitLab | Clones beside this folder, `IGT_GITLAB_TOKEN` (`read_api`), VPN | A timer on the home server, Mondays at 08:00. It [does nothing at the moment](BUGS.md#open) |

The timer runs `scripts/refresh-activity.sh`, which pushes only the data to `main` and skips the run when anything else is unpushed. To install it:

```bash
systemctl --user link ~/projects/portfolio/scripts/systemd/portfolio-activity.{service,timer}
systemctl --user enable --now portfolio-activity.timer
loginctl enable-linger
```

`journalctl --user -u portfolio-activity` shows the last runs.
