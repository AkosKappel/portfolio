import { describe, expect, it } from "vitest";
import { usesTech } from "./tech-match";

describe("usesTech", () => {
  it("matches the technology alone or as the first word of a longer name", () => {
    expect(usesTech(["Elixir", "Phoenix LiveView"], "Phoenix")).toBe(true);
    expect(usesTech(["Kotlin"], "kotlin ")).toBe(true);
  });

  it("does not match a different technology that starts with the same letters", () => {
    expect(usesTech(["JavaScript", "p5.js"], "Java")).toBe(false);
    expect(usesTech(["Reactor"], "React")).toBe(false);
  });
});
