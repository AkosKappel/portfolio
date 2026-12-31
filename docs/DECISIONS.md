# Decisions

Newest last. A changed decision keeps its entry and points to the one that replaces it.

## DEC-01: English at the root, no redirect by language

2026-10-09. A shared link always opens in the language it was shared in.

## DEC-02: Navy identity from the logo

2026-10-09, owner. An earlier "measuring instrument" look with signal colours was rejected.

## DEC-03: Biome

2026-10-09, owner. One tool for linting and formatting instead of ESLint with plugins.

## DEC-04: No animation library

2026-10-09. CSS and React `ViewTransition` cover all motion, with less JavaScript and nothing hidden when a script does not run.

## DEC-05: Contact form through Resend

2026-10-12. A Server Action calls its HTTP API directly, without an SDK or a server of our own.

## DEC-06: Full themes instead of accent colours

2026-10-15, owner. Five complete themes for each mode ([DESIGN.md](DESIGN.md#themes)). Changing only the accent made too little difference.

## DEC-07: No lab page

2026-10-15, owner. A page with WebGL experiments was built and removed. The particle background took its place.

## DEC-08: The CV is generated from the content

2026-11-09. The site and the LaTeX files had drifted apart ([CONTENT.md](CONTENT.md#the-cv)).

## DEC-09: Skills and Education keep their own pages

2026-11-11. They were folded into About and Experience on 2026-11-09 for a shorter navigation, then restored.

## DEC-10: The chat is a separate Worker on free models

2026-11-25. The site stays static and its keys stay out of it. No provider account has a payment method, so nothing can be billed.

## DEC-11: JavaScript budget of 320 KB

2026-11-25. Raised once, from 300 KB, for the 404 card and the chat button, after checking where the bytes came from.

## DEC-12: Chats stay in the browser

2026-12-02. Visitors can return to earlier chats, and the server stores none.

## DEC-13: A long-lived preview branch

2026-12-11. Every release is seen on a real address before it reaches the live site ([OPERATIONS.md](OPERATIONS.md#releasing)).

## DEC-14: Work and personal projects side by side

2026-12-13. Work case studies moved from `/experience/<id>` to `/projects/<id>`, with redirects, so that all projects can be searched in one place.

## DEC-15: Notes in English only

2026-12-14. Translating technical articles into five languages costs more than it brings. The page around them is translated.

## DEC-16: No "In short" box on project pages

2026-12-28, owner. Built and removed before release. The summary, facts and section links already introduce a project.

## DEC-17: Documentation in `docs/`

2026-12-28, owner. The same structure as Movie Night and Vesper. The README is for visitors, `docs/` for working on the site. The backlog stays local.

## DEC-18: Activity by platform, not by work and personal

2026-12-31, owner. The page showed too clearly when I work on my job and when on my own projects. All GitLab accounts and work repositories are one source, also in the public data file.
