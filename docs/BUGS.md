# Bugs

Known bugs, and fixed ones that teach something. Small bugs found and fixed within the same task do not need an entry.

## Open

| Since      | Bug                                                                                                                                                                                                                      | Way out                                           |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------- |
| 2026-12-14 | The weekly refresh of the work activity does nothing: `scripts/refresh-activity.sh` runs only on `main`, and the checkout on the home server is now on `preview`. Personal activity is still refreshed by GitHub Actions | Let the script work in its own worktree of `main` |

## Fixed

| Date       | Bug                                                                                                                            | What it teaches                                                                                  |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| 2026-12-28 | `/projects` showed the key `common.present` instead of "now"                                                                   | A nested `NextIntlClientProvider` replaces the outer messages. Pass every key its components use |
| 2026-12-28 | The header was wider than a small phone in some languages                                                                      | Check the header in all languages at 320 px                                                      |
| 2026-11-25 | Every page grew when the 404 card and the chat button were added                                                               | Next.js ships client components of the layout and the 404 page with every page                   |
| 2026-10-19 | Pages were slow on phones although desktop scores were fine. Logos were repeated in every page, and the archive rendered twice | Measure on a throttled phone. Logos now come from one sprite, and CI has a mobile budget         |
| 2026-10-12 | Demo links led nowhere after a server went down, and nobody noticed                                                            | A weekly job checks every external link                                                          |
| 2026-10-09 | Sections stayed invisible without JavaScript and in headless browsers, because an animation had to reveal them                 | Content is visible by default. Motion may move it, not hide it                                   |
