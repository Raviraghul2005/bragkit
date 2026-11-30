import { describe, expect, it } from "vitest";
import { checkedValues, describeExhibit, html } from "../../internal/testing";
import { RadioDial, stationAt } from "./RadioDial";
import { meta as exhibit } from "./meta";

describeExhibit(RadioDial, exhibit, import.meta.url, ["Balanced", "Good for most everyday tasks"]);

describe("RadioDial", () => {
  it("spreads the stations across the band", () => {
    expect(stationAt(0, 3)).toBe(10);
    expect(stationAt(1, 3)).toBe(50);
    expect(stationAt(2, 3)).toBe(90);
  });

  it("is a radio group a form can send", () => {
    const out = html(RadioDial, { name: "model", defaultValue: "deep" });
    expect(out).toContain('role="radiogroup"');
    expect(out.match(/name="model"/g)).toHaveLength(3);
    expect(checkedValues(out)).toEqual(["deep"]);
  });
});
