import { describe, expect, it } from "vitest";
import { lastModified } from "./last-modified";

describe("lastModified", () => {
  it("dates a file from its last commit", () => {
    const date = lastModified("src/content/site.ts");
    expect(date).toBeInstanceOf(Date);
    expect(date?.getTime()).toBeLessThanOrEqual(Date.now());
  });

  it("has no date for a path git does not know", () => {
    expect(lastModified("src/content/no-such-file.ts")).toBeUndefined();
  });
});
