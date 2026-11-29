import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { GoalThermometer } from "./GoalThermometer";
import { meta as exhibit } from "./meta";

describeExhibit(GoalThermometer, exhibit, import.meta.url, ["New roof", "$6,200 of $10,000", "Goal $10,000"]);

describe("GoalThermometer", () => {
  it("fills by the share of the goal, never past the top", () => {
    expect(html(GoalThermometer, { value: 250, goal: 1000 })).toContain("--bk-gt-p:0.25");
    expect(html(GoalThermometer, { value: 5000, goal: 1000 })).toContain("--bk-gt-p:1");
  });

  it("is a meter and takes a format", () => {
    const out = html(GoalThermometer, { value: 5, goal: 10, format: (n: number) => `${n} EUR` });
    expect(out).toContain('role="meter"');
    expect(out).toContain("5 EUR of 10 EUR");
  });
});
