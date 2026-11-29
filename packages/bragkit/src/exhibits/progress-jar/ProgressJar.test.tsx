import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { ProgressJar, marbleCount } from "./ProgressJar";
import { meta as exhibit } from "./meta";

describeExhibit(ProgressJar, exhibit, import.meta.url, ["Lessons", "18 of 30"]);

describe("marbleCount", () => {
  it("draws one marble per unit for small goals and keeps big ones in proportion", () => {
    expect(marbleCount(18, 30)).toBe(18);
    expect(marbleCount(500, 1000)).toBe(18);
    expect(marbleCount(50, 10)).toBe(10);
    expect(marbleCount(-3, 10)).toBe(0);
  });
});

describe("ProgressJar", () => {
  it("is a meter and draws its marbles at rest on the server", () => {
    const out = html(ProgressJar, { value: 4, goal: 8 });
    expect(out).toContain('role="meter"');
    expect(out.match(/class="bk-pj-marble"/g)).toHaveLength(4);
    expect(out).not.toContain("data-new");
  });
});
