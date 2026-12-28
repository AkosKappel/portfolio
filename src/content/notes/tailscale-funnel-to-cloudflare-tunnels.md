---
title: Moving my self-hosted apps from Tailscale Funnel to Cloudflare Tunnels
summary: Why one Tailscale sidecar per app worked until I wanted my own domain, how one Cloudflare Tunnel per app replaced it, and what the move cost my users.
date: 2026-12-14
tags: self-hosting, Docker, Cloudflare, Tailscale
project: home-server
draft: false
---

Several of my projects need a backend and a database, so they run on a notebook at home: Ubuntu in WSL 2 with Docker, one Docker Compose project per app. The connection sits behind my provider's NAT, so opening ports on the router was never an option, and I would not want the notebook exposed anyway. Every app has to be reached through a connection the notebook opens itself.

## First version: Tailscale Funnel

The first public app went out through Tailscale Funnel on the Windows side of the notebook, under a path like `/wtech` of the machine's `ts.net` name. It worked, but one node can share only ports 443, 8443 and 10000 through Funnel. Every further app would have needed its own path or an odd port, so every app would have to support a URL prefix, and all of them would share one hostname and one config.

So each app got its own Tailscale container instead: a sidecar in the app's Compose project, in userspace networking mode, with a tagged auth key and a serve config that turns Funnel on. Each app had its own `ts.net` hostname at the root, no URL prefix and its own switch. `docker compose up` put an app online, and stopping its sidecar took only that app offline.

Two limits showed up later:

- The hostnames stayed on `ts.net`, because Funnel cannot serve a custom domain.
- Every new app needs a valid reusable auth key, and those keys expire.

## Second version: one Cloudflare Tunnel per app

When the portfolio moved to `akoskappel.dev`, I wanted the apps on subdomains of it. I looked at three ways to get there:

- **Paths on the portfolio**, such as `akoskappel.dev/budgetmaster`. Vercel would proxy every request to my home, and each app would need a URL prefix and new cookie and auth settings.
- **One `cloudflared` container for all apps.** Only one container to run, but it would have to join every app's Docker network, and stopping it would take every app offline.
- **One tunnel and one `cloudflared` container per app.** The same shape as the Tailscale sidecars: each app keeps its own Compose file and its own switch.

I chose the last one. Each app has a named tunnel routed to `<app>.akoskappel.dev`, and its Compose project gets one more file:

```yaml
services:
  cloudflared:
    image: cloudflare/cloudflared:2026.12.0
    restart: unless-stopped
    command: tunnel --no-autoupdate --url http://nginx:80 run
    deploy:
      resources:
        limits:
          memory: 128M
    env_file:
      - cloudflared/tunnel.env
    networks:
      - app-network
    depends_on:
      - nginx
```

There is no ingress file. `--url` sends every request to the app's nginx, which keeps doing the routing it already did. The token sits in `cloudflared/tunnel.env`, readable only by me and never committed, and the file is switched on through `COMPOSE_FILE` in the app's `.env`.

Cloudflare's edge now terminates TLS. nginx still logs the real visitor address, because Cloudflare puts it last in `X-Forwarded-For`, so the monitoring that reads those logs kept working without changes.

## What the move cost

Every app got a new hostname. Old links were redirected for a while, but passkeys belong to the hostname they were created on, and a redirect cannot move them. The users of two apps had to sign in with their password once and add their passkeys again.

The lesson: settle the final domain before anyone creates an account.

Traffic also passes through Cloudflare now, so its limits apply, such as 100 MB request bodies on the free plan. And the apps are only up while the notebook is on and online, which is why their uptime is checked from outside, by UptimeRobot, and not from the notebook itself.

## What stayed the same

The rule that survived both versions is one entry point per app, living in that app's own Compose project. Adding an app never touches the others, and taking one offline for maintenance is one command. It costs one more small container per app, which is worth it on a machine where all apps share the same memory.
