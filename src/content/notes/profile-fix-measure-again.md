---
title: Profile, fix, measure again: speeding up slow pages in a Phoenix LiveView app
summary: How flame graphs, batched queries and a benchmark rerun on old commits made the slowest screens of a business platform several times faster, and showed what got slower.
date: 2026-12-14
tags: Elixir, Phoenix, performance, PostgreSQL, MongoDB
project: core3
draft: false
---

Core3 is a business platform for projects, attendance, HR, CRM and ticketing, built in Elixir with Phoenix LiveView on PostgreSQL and MongoDB. I am responsible for its project management module. Users complained that some pages were slow, and "slow" was all they could tell me.

## Profile first

Instead of guessing, I recorded flame graphs of the slow actions. Opening a project took over two seconds and more than 300 database queries, most of them loading asset labels one row at a time. The other slow screens looked the same: hundreds of small queries, many repeating the same lookup for every row.

That pointed to batching and caching, not to rewriting pages. I fixed the slowest screens in three steps over several months.

## Three steps

**Task details and the Scrum board.** The task drawer loaded far more than it showed, and the Scrum board rendered every sprint up front. Sprints now load when they are expanded, one at a time.

**Project spaces and labels.** The list of project spaces made a separate lookup for every space, and every table row looked up its labels on its own. One database aggregation now loads the spaces, with infinite scroll, and the labels come with the rows. The shared table and task components use the same lookup, so the task screens got faster too.

**Activity feeds and labels in the pipeline.** The project activity feed resolved every audit entry separately. New columns in the audit log let it read what it needs directly. Task labels moved from application code into the database pipeline.

Caching labels and settings removed many more queries, but a stale cache is worse than a slow page. Every cached entry is cleared when its data changes, and administrators can see and clear the cache in the app.

## Measure after every step, too

A single "before" number would have hidden half the story. Later I rebuilt the versions before and after each step and measured them on the same generated data: about 6,000 tasks in 400 projects and 24,000 time entries, with no real users. A headless browser repeated each action five times, and the times are medians until the data is on screen.

| Action                                       | Before    | After    |
| -------------------------------------------- | --------- | -------- |
| Expanding a sprint (step 1)                  | 5,586 ms  | 732 ms   |
| Projects in a space (step 2)                 | 11,842 ms | 1,347 ms |
| List of project spaces (step 2)              | 3,054 ms  | 627 ms   |
| Opening a project (step 2)                   | 14,847 ms | 4,191 ms |
| Project activity, twice the entries (step 3) | 11,861 ms | 6,680 ms |

The first step ran on a copy of the data made for the older database schema, so the numbers compare within a step, not across steps.

The same runs showed what got worse. After the first step, opening a project was faster but made about three times as many database calls, cached lookups stopped helping on some pages, and the filters became slower. After the third, the space activity feed showed more entries but loaded a little slower. Those are on my list now, and I would not have known about them without measuring every version the same way.

## What I took from it

- Measure before optimizing. The profile, not a guess, decided what to fix first.
- Measure after each step, with the same benchmark on every version. It shows what got faster and what got slower.
- Write the pattern down. In a large codebase, a documented way to do infinite scroll helps the whole team build it the same way in every module.
