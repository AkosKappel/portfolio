# Design

A calm page in the charcoal and navy of the AK logo, where the projects bring the colour. Tokens and shared styles are in `src/app/globals.css`.

## Colours

| Token                                    | For                                                                        |
| ---------------------------------------- | -------------------------------------------------------------------------- |
| `paper`, `surface`                       | Page background, cards and panels                                          |
| `ink`, `muted`                           | Text, secondary text                                                       |
| `line`                                   | Borders                                                                    |
| `accent`, `accent-soft`, `on-accent`     | Links, main button and focus ring; hover background; text on the accent    |
| `series-1` to `series-8`, `series-other` | Charts, in this fixed order, chosen to stay apart for colour-blind readers |

Use the tokens, never a fixed colour, so that every theme works.

## Themes

Light has Default, Corporate, Nord, Cupcake and Retro. Dark has Default, Dracula, Dim, Coffee and Synthwave. Each mode remembers its theme, and a script in the head applies it before the first paint. Print always uses the light default.

Every pair of text and background has a contrast of at least 4.8:1 (measured 2026-12-28), and CI runs axe on all themes. Measure again after changing a colour.

## Type

Bricolage Grotesque for headings, IBM Plex Sans for text, both through `next/font`.

## Icons and logos

- Lucide for the interface. Icons are decorative: words stand beside them, or the button has a label.
- Simple Icons for technologies ([adding one](CONTENT.md#a-technology)).
- The AK logo is `src/components/ui/logo.tsx`.

## Shared parts

| Part                               | For                                                                                                 |
| ---------------------------------- | --------------------------------------------------------------------------------------------------- |
| `button-primary`, `button-outline` | The one main action of a page, all others                                                           |
| `link`, `hover-lift`, `tech-tag`   | Links in text, clickable cards, technology tags                                                     |
| `select-menu`                      | A native select whose list looks like the other menus. Browsers that cannot style it show their own |
| `Page`                             | Frame of every page, with the page transition                                                       |
| `DetailSection`, `SectionLinks`    | Sections of a project page and the row of links to them                                             |
| `Modal`                            | Dialogs, on the native `<dialog>`                                                                   |

## Motion

- CSS and React `ViewTransition` only, no animation library.
- Content rises into place while scrolling, but never fades: a half-faded card fails the contrast check, and hidden content can stay hidden ([bug](BUGS.md#fixed)).
- The particle background is WebGL2. It is off below 1024 px, on touch screens and without a graphics card, and pauses in hidden tabs.
- Everything respects `prefers-reduced-motion`.

## Accessibility

WCAG 2.2 AA is the minimum: visible focus, keyboard for everything, one `h1` per page, headings in order, no horizontal scrolling at 320 px. Check changes in both modes, on a phone and on a desktop.
