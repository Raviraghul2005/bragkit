import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { RatingKnob, stepAngle } from "./RatingKnob";
import { meta as exhibit } from "./meta";

describeExhibit(RatingKnob, exhibit, import.meta.url, ["How was your order?", "Great"]);

describe("stepAngle", () => {
  it("spreads the steps over 270 degrees", () => {
    expect(stepAngle(1, 5)).toBe(-135);
    expect(stepAngle(3, 5)).toBe(0);
    expect(stepAngle(5, 5)).toBe(135);
  });
});

describe("RatingKnob", () => {
  it("is a slider with the step's word as its value text", () => {
    const out = html(RatingKnob, { value: 2 });
    expect(out).toContain('role="slider"');
    expect(out).toContain('aria-valuetext="2: Fair"');
    expect(out.match(/data-on/g)).toHaveLength(2);
  });
});
