import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { Gauge } from "./Gauge";
import { meta as exhibit } from "./meta";

describeExhibit(Gauge, exhibit, import.meta.url, ["Load", "72"]);

describe("Gauge", () => {
  it("points the needle by the value's share of the scale", () => {
    expect(html(Gauge, { value: 0 })).toContain("--bk-gg-a:-120deg");
    expect(html(Gauge, { value: 50 })).toContain("--bk-gg-a:0deg");
    expect(html(Gauge, { value: 400, max: 200 })).toContain("--bk-gg-a:120deg");
  });

  it("is a meter with readable text, and draws the mark only when given", () => {
    const out = html(Gauge, { value: 12, unit: "ms" });
    expect(out).toContain('role="meter"');
    expect(out).toContain('aria-valuetext="12 ms"');
    expect(out).not.toContain("bk-gg-zone");
    expect(html(Gauge, { mark: 80 })).toContain("bk-gg-zone");
  });
});
