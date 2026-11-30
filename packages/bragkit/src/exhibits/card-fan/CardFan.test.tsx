import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { CardFan, fanAngle } from "./CardFan";
import { meta as exhibit } from "./meta";

describeExhibit(CardFan, exhibit, import.meta.url, ["Plan a week of dinners"]);

describe("CardFan", () => {
  it("fans the cards evenly", () => {
    expect(fanAngle(0, 4)).toBe(-12);
    expect(fanAngle(3, 4)).toBe(12);
    expect(fanAngle(0, 1)).toBe(0);
  });

  it("is a labelled group of buttons, at most five", () => {
    const out = html(CardFan, { suggestions: ["a", "b", "c", "d", "e", "f"] });
    expect(out).toContain('role="group"');
    expect(out.match(/<button/g)).toHaveLength(5);
  });
});
