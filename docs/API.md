# API

## Our own

| Address                                   | Returns                                                                                                                                                                                                              |
| ----------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/api/demo-status`                        | `{ checkedAt, demos: { <slug>: "up" \| "down" } }`. A demo is up when it answers below 500 within five seconds. The CDN keeps the answer for five minutes, and a request that skips it gets one at most a minute old |
| `/commands/<language>.json`               | Entries of the command palette                                                                                                                                                                                       |
| `/llms.txt`                               | Overview of the site for language models                                                                                                                                                                             |
| `/llms-full.txt`                          | The content in one file, at most 40,000 characters (tested), without e-mail or phone                                                                                                                                 |
| `/projects/<slug>.md`, `/notes/<slug>.md` | One page as Markdown                                                                                                                                                                                                 |
| `/notes/rss.xml`                          | Feed of the notes                                                                                                                                                                                                    |
| `/tech-icons.svg`                         | Sprite with the technology logos                                                                                                                                                                                     |

All but the first are static files made at build time. The [assistant](#portfolio-assistant) and the [MCP server](https://github.com/AkosKappel/portfolio-mcp) read the `llms` and Markdown files, so moving one breaks them.

## portfolio-assistant

The Worker behind the chat, in [its own repository](https://github.com/AkosKappel/portfolio-assistant), which documents models, limits and privacy. Full reference: [ai.akoskappel.dev/docs](https://ai.akoskappel.dev/docs).

| Request                                                                                        | Used for                                                                                                            |
| ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `POST /chat` with `messages`, `locale`, `page`, `turnstileToken`, optional `mode: "recruiter"` | An answer as a text stream. Headers `X-Assistant-Model` and `X-Assistant-Sources` name the model and the pages used |
| `POST /feedback` with `model`, `rating`                                                        | Thumbs up or down, without the conversation                                                                         |
| `GET /evals`                                                                                   | Test results on `/assistant`                                                                                        |

- The client side is in `src/lib/assistant.ts`. Change a request or response in both repositories.
- An answer ends with a separator and a signature. The Worker accepts earlier answers as context only with it.
- At most 10 messages, 1,000 characters each and 6,000 in total are sent; a job description may have 5,000.
- The Worker answers only origins in its `ALLOWED_ORIGINS`: the live site and the preview.

## Other services

| Service                                                              | For                                          | Called from                  |
| -------------------------------------------------------------------- | -------------------------------------------- | ---------------------------- |
| [Resend](https://resend.com)                                         | Sends the contact form as e-mail             | Server Action                |
| [Cloudflare Turnstile](https://developers.cloudflare.com/turnstile/) | Bot check of the chat                        | Browser, when the chat opens |
| Vercel Web Analytics, Speed Insights                                 | Visits and loading times, without cookies    | Browser                      |
| GitHub and GitLab APIs                                               | [Activity data](OPERATIONS.md#activity-data) | Weekly jobs                  |
| [IndexNow](https://www.indexnow.org)                                 | Tells search engines about a release         | GitHub Actions               |
| [Codecov](https://codecov.io)                                        | Coverage badge                               | GitHub Actions               |
