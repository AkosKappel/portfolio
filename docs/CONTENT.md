# Content

Page content is in `src/content/`, interface text in `messages/<language>.json`. `pnpm test` finds missing translations, broken image paths, wrong dates and technologies without a logo.

## Writing

- Every text exists in English, Slovak, German, Czech and Hungarian. Write naturally in each, not word for word.
- Address the reader formally (`vy`, `Sie`, `Ön`). The terminal page may be casual.
- Plain, exact and in the present: no bragging, no counts that change, no "rebuilt in" years, no em dashes. Dates are absolute.
- Say what my part was. "Responsible for the project management module" is right, "led the project" is not.
- Work projects show only what the employer and client allow: no internal names, code, client details or data of real people.

## A project

1. Take a screenshot 1600 px wide, best at 16:10, and convert it:

   ```bash
   magick screenshot.png -resize '1600x>' -quality 80 public/images/projects/<slug>.webp
   ```

2. Create `src/content/projects/<slug>.ts` and add it to `src/content/projects/index.ts`. Its position there is the "Recommended" order. All fields are explained in `src/content/types.ts`.
3. Run `pnpm test`.

The card, page, sitemap, search and Markdown version follow from the entry. `featured` puts it on the home page. Without an image the card shows a generated placeholder.

## A work project

Add an entry to `src/content/case-studies.ts` whose `id` matches a work item in `src/content/experience.ts`. Name, role, team and stack come from that item. Its page is `/projects/<id>`, and `/experience` links to it.

## A note

Create `src/content/notes/<slug>.md` in English, with headings from `##`:

```text
---
title: What the note is about
summary: One sentence for the list, previews and the feed.
date: 2026-12-14
tags: Docker, Cloudflare
project: home-server
draft: true
---
```

- `project` is optional: the slug of the project it is about. The two pages then link to each other.
- `draft: true` shows the note only in development and on previews. Set `false` to publish it.
- The page, feed, sitemap and Markdown version follow from the file. HTML in a note is shown as text.

## A technology

Names in `stack` and `skills` need a logo and a link:

- One colour: add it from Simple Icons to `src/lib/tech-icons.data.ts` with its `url`.
- Several colours, or not in Simple Icons: put an SVG in `public/icons/`, list it in `src/lib/tech-icons.ts` and add its address to `techLinks`.

## The CV

Contacts, jobs, skills, degrees and project links come from the same content as the site. Only wording that the one-page PDF needs is in `src/content/cv.ts`. Never edit `latex/main-*.tex` by hand: they are generated, and `pnpm test` fails when they are out of date.

After a change (needs `latexmk`, `pdftoppm` and ImageMagick):

```bash
./scripts/build-cv.sh
```

It writes the PDFs in English and Slovak, each with and without a photo, and the page images for phones. If the number of pages changes, update `pages` in `src/content/site.ts`. The public CV has no birth date or street address.
