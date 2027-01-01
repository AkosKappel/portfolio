import { describe, expect, it, vi } from "vitest";
import { projects } from "../content/projects";
import { checkDemo, checkDemos, recentStatus } from "./demo-status";

const answer = (status: number) => (async () => new Response(null, { status })) as typeof fetch;

describe("checkDemo", () => {
  it("counts redirects and client errors as up", async () => {
    expect(await checkDemo("https://demo.test", answer(200))).toBe("up");
    expect(await checkDemo("https://demo.test", answer(302))).toBe("up");
    expect(await checkDemo("https://demo.test", answer(405))).toBe("up");
  });

  it("counts server errors and failed requests as down", async () => {
    expect(await checkDemo("https://demo.test", answer(502))).toBe("down");
    expect(await checkDemo("https://demo.test", answer(530))).toBe("down");
    const offline = (async () => {
      throw new TypeError("fetch failed");
    }) as typeof fetch;
    expect(await checkDemo("https://demo.test", offline)).toBe("down");
  });
});

describe("checkDemos", () => {
  it("checks every project with a live demo", async () => {
    const status = await checkDemos(answer(200));
    const deployed = projects.filter((project) => project.liveUrl).map((p) => p.slug);
    expect(Object.keys(status).sort()).toEqual(deployed.sort());
    expect(Object.values(status)).not.toContain("down");
  });
});

describe("recentStatus", () => {
  it("checks the demos at most once a minute", async () => {
    const fetcher = vi.fn(answer(200));
    const first = await recentStatus(fetcher, 0);
    const checks = fetcher.mock.calls.length;
    expect(await recentStatus(fetcher, 59_999)).toBe(first);
    expect(fetcher).toHaveBeenCalledTimes(checks);
    await recentStatus(fetcher, 60_000);
    expect(fetcher).toHaveBeenCalledTimes(2 * checks);
  });
});
