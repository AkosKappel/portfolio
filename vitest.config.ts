import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // Covers the helpers with logic; pages and components are covered by the Playwright suite.
    coverage: {
      include: ["src/lib/**/*.ts"],
      exclude: ["src/lib/**/*.test.ts", "src/lib/**/*.data.ts"],
      reporter: ["text-summary", "lcov"],
    },
    projects: [
      { test: { name: "unit", include: ["src/**/*.test.ts"] } },
      // Hits every external link; run with `pnpm check:links`, not on every push.
      { test: { name: "links", include: ["src/**/*.links.ts"], testTimeout: 30_000 } },
    ],
  },
});
