import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { figure, FlapStats } from "./FlapStats";
import { meta as exhibit } from "./meta";

describeExhibit(FlapStats, exhibit, import.meta.url, ["Orders shipped", "12,480", "99.98%"]);

describe("FlapStats", () => {
  it("writes numbers with separators and leaves strings alone", () => {
    expect(figure(1234567)).toBe("1,234,567");
    expect(figure(1234567, "de-DE")).toBe("1.234.567");
    expect(figure("4.8/5")).toBe("4.8/5");
    expect(figure(Number.NaN)).toBe("–");
  });

  it("renders the real values first, as a description list", () => {
    const out = html(FlapStats, { stats: [{ label: "Users", value: 90210 }] });
    expect(out).toContain("<dl");
    expect(out).toContain('<span class="bk-sr">90,210</span>');
  });
});
