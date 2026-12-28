# Features

What each part does. How it is built: [ARCHITECTURE.md](ARCHITECTURE.md).

## Pages

| Page                                   | Shows                                                                                       |
| -------------------------------------- | ------------------------------------------------------------------------------------------- |
| `/`                                    | Introduction, stack, a few numbers, featured projects, the current job, how I work, contact |
| `/projects`                            | All projects with [search and filters](#projects-archive)                                   |
| `/projects/<slug>`                     | A [case study](#case-studies), personal or work                                             |
| `/experience`, `/education`, `/skills` | Jobs, degrees and theses, technologies linked to the projects that use them                 |
| `/activity`                            | [Contribution calendar](#activity)                                                          |
| `/about`, `/contact`                   | About me, contact form and profiles                                                         |
| `/cv`, `/cv/pdf`                       | The CV as a page with print styles, and the PDF to share as a link                          |
| `/notes`                               | Technical [notes](#notes)                                                                   |
| `/chat`, `/assistant`                  | The [chat](#chat) on a full page, and how it works                                          |
| `/uses`, `/colophon`                   | My tools, and how this site is built                                                        |
| `/terminal`                            | The same content from a command line, with completion, history and a few surprises          |

## Projects archive

Search that forgives typing errors, filters by area, sorting, cards or a table. All of it is kept in the URL, so a view can be shared.

## Case studies

- Sections appear only when a project has them: my part, decisions, architecture, measurements, lessons, what a rebuild changed, notes, gallery. A row of links jumps between them.
- **Gallery:** opens in a lightbox with zoom, swipe and keyboard.
- **Comparison:** a slider between the old and the new version.
- **Measurements:** bars that replay the measured times at real speed.
- **Demo status:** whether the live demo answers now ([endpoint](API.md#our-own)).
- A project and the notes about it link to each other.

## Command palette

Ctrl K, ⌘K or the search button opens pages, projects and sections, switches theme or language and copies the e-mail address. It loads on first use.

## Activity

One calendar of personal and work contributions from GitHub, GitLab and local work repositories, with filters, streaks, commit times and languages per year. The data holds only counts, never names ([where it comes from](OPERATIONS.md#activity-data)).

## Notes

Written in English, with an RSS feed and a Markdown version of each. Drafts appear only in development and on previews ([adding one](CONTENT.md#a-note)).

## Chat

"Ask about me" answers questions from the site's own content.

- A floating button on every page, or `/chat` with the list of previous chats.
- Answers name the pages they come from, suggest follow-up questions, and can be stopped, copied, rated or downloaded.
- **Recruiter mode** compares a pasted job description with the portfolio.
- Questions can be spoken where the browser supports it.
- Chats are saved only in the browser, at most 30, and can be deleted one by one.
- `/assistant` shows the latest weekly test results of the models.

The answers come from a separate Worker ([API.md](API.md#portfolio-assistant)). Without its settings the chat is hidden.

## Everywhere

- English, Slovak, German, Czech and Hungarian.
- Light and dark mode with five themes each ([DESIGN.md](DESIGN.md#themes)).
- A generated preview image, structured data and `hreflang` links on every page.
