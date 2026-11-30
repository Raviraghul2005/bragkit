import { describe, expect, it } from "vitest";
import { checkedValues, describeExhibit, html } from "../../internal/testing";
import { GearShift, leverAngle } from "./GearShift";
import { meta as exhibit } from "./meta";

describeExhibit(GearShift, exhibit, import.meta.url, ["Monthly", "Yearly"]);

describe("GearShift", () => {
  it("leans the lever evenly across the gate", () => {
    expect(leverAngle(0, 2)).toBe(-30);
    expect(leverAngle(1, 2)).toBe(30);
    expect(leverAngle(1, 3)).toBe(0);
  });

  it("is a named radio group a form can send", () => {
    const out = html(GearShift, { name: "period", defaultValue: "yearly" });
    expect(out).toContain('role="radiogroup"');
    expect(out).toContain('aria-label="Billing"');
    expect(checkedValues(out)).toEqual(["yearly"]);
    expect(out).toContain("--bk-gs-turn:30deg");
  });
});
