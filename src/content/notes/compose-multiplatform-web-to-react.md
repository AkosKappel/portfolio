---
title: Why we kept Kotlin Multiplatform for mobile but rewrote the web app in React
summary: Compose Multiplatform shared one codebase across Android, iOS and the web, and the web version is the one we moved to React. What did not work in the browser, and what replaced it.
date: 2026-12-14
tags: Kotlin Multiplatform, Compose Multiplatform, React, TanStack
project: wydo
draft: false
---

WYDO helps people find sports activities nearby, join groups and meet others to play with. It runs on Android, iOS and the web, in four languages, on a Kotlin and Spring Boot backend. We are three developers. Since February 2026 I have worked on the mobile app in Kotlin Multiplatform, and later also on the web app.

## One codebase on three platforms

The app started as one Compose Multiplatform codebase. On Android and iOS that paid off: the map that clusters activities and loads them as you move, search and filters, groups with posts and comments, ratings and the chat over WebSockets that reconnects on its own are written once and behave the same on both phones.

The first web version was the same app compiled to WebAssembly. It ran, but it did not behave like a website:

- **No proper URL routing.** Pages did not have real addresses, so links, the back button and sharing a page did not work the way people expect.
- **Text drawn on a canvas.** Compose renders into a canvas, so text could not be selected or copied, and the browser could not treat the page as a document.
- **Thin tooling.** Compared with web-native options, there was little for debugging, performance work and search engines.

For an app people find through search and share by link, those are not details.

## The web app in React

I rewrote the web app in React and TanStack, with an improved UI, against the same backend API. The mobile apps stayed in Kotlin Multiplatform.

Two choices made it manageable next to a backend that keeps changing:

- **Generated API types.** The backend has more than 250 endpoints. Instead of writing request types by hand, the web app generates its client and types from the backend's OpenAPI spec with Orval. A changed endpoint shows up as a type error, not as a bug in production.
- **Real-time data in one cache.** Chat messages and notifications arrive over WebSockets (STOMP) and go straight into the TanStack Query cache, so every screen that shows that data updates without keeping its own socket state.

The web app now has what the canvas version could not: real routes with per-page SEO and real 404 pages, virtualized feeds, push notifications, passkey login and an installable PWA.

## What I would tell another team

Sharing code between Android and iOS with Kotlin Multiplatform was worth it. The web is a different platform with its own expectations, and treating it as a third phone screen did not work for us. If people reach a product through links and search, I would plan the web app separately from the start.
