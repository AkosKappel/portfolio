import { projects } from "../content/projects";

export type DemoStatus = "up" | "down";
type Demos = Record<string, DemoStatus>;

/**
 * A demo counts as up when it answers below 500. Cloudflare answers 502 or 530 when the
 * home server or its tunnel is off, and a hung server runs into the timeout.
 */
export async function checkDemo(url: string, fetcher: typeof fetch = fetch): Promise<DemoStatus> {
  try {
    const response = await fetcher(url, {
      method: "HEAD",
      redirect: "manual",
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    return response.status < 500 ? "up" : "down";
  } catch {
    return "down";
  }
}

/** Status of every deployed demo (home server, Vercel, GitHub Pages), keyed by project slug. */
export async function checkDemos(fetcher: typeof fetch = fetch) {
  const demos = projects.flatMap((project) =>
    project.liveUrl ? [{ slug: project.slug, url: project.liveUrl }] : [],
  );
  const results = await Promise.all(
    demos.map(async ({ slug, url }) => [slug, await checkDemo(url, fetcher)] as const),
  );
  return Object.fromEntries(results) as Demos;
}

const RECENT_MS = 60_000;
let recent: { at: number; status: Promise<{ checkedAt: string; demos: Demos }> } | undefined;

/**
 * The status from at most a minute ago. The CDN cache in front can be skipped (any query string
 * does), and without this each such request would reach every demo.
 */
export function recentStatus(fetcher: typeof fetch = fetch, now = Date.now()) {
  if (!recent || now - recent.at >= RECENT_MS) {
    const checkedAt = new Date(now).toISOString();
    recent = {
      at: now,
      status: checkDemos(fetcher).then((demos) => ({ checkedAt, demos })),
    };
  }
  return recent.status;
}
