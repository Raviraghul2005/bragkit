import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { BalanceScale, tilt } from "./BalanceScale";
import { meta as exhibit } from "./meta";

describeExhibit(BalanceScale, exhibit, import.meta.url, ["By hand", "9 h"]);

describe("tilt", () => {
  it("tips toward the heavier side, up to the limit", () => {
    expect(tilt(50, 50)).toBe(0);
    expect(tilt(0, 10, 14)).toBe(14);
    expect(tilt(10, 0, 14)).toBe(-14);
    expect(tilt(0, 0)).toBe(0);
    expect(tilt(Number.NaN, 5, 10)).toBe(10);
  });

  it("marks the heavier side", () => {
    const out = html(BalanceScale, { left: { label: "A", value: 9 }, right: { label: "B", value: 1 } });
    expect(out).toContain('data-side="left" data-heavier="true"');
  });
});
