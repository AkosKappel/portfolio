# Specification

## Purpose

Show who Ákos Kappel is as a software engineer, with evidence: projects that can be opened, decisions that are explained and code that can be read.

## Who it is for

- **A recruiter** with a minute: role, stack, current job, CV and contact.
- **An engineer in an interview** who wants depth: case studies with decisions, measurements and lessons.
- **A client or colleague** who follows a link to one project.
- **Software that reads the site:** search engines, feed readers and AI assistants.

## Principles

1. **The main facts first.** Details follow for those who want them.
2. **Plain and exact words.** No bragging, no numbers that go out of date. The rules are in [CONTENT.md](CONTENT.md#writing).
3. **Everyone can use it.** WCAG 2.2 AA, keyboard, screen reader, phone, five languages, and readable without JavaScript.
4. **Fast on a phone.** Budgets in CI stop a slow page ([performance](ARCHITECTURE.md#performance)).
5. **Every text has one source.** Pages, CV, search, feeds and the chat's knowledge come from the same content.
6. **Nothing optional is needed.** The site works when the chat, the contact form or a demo is down.
7. **Employers and clients decide** what is shown of their work.

## What it does not do

- No accounts, cookies or advertising.
- No content management system or database: content is code, checked by tests.
- No redirect by browser language. Visitors choose, and links stay as they were shared.
- No demos inside the site. Projects run on their own addresses.
