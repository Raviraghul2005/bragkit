import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { PiggyBank } from "./PiggyBank";
import { meta as exhibit } from "./meta";

describeExhibit(PiggyBank, exhibit, import.meta.url, ["New bike", "£120 of £400", "Add £10"]);

describe("PiggyBank", () => {
  it("is a meter, and says when the goal is reached", () => {
    const out = html(PiggyBank, { saved: 250, goal: 200 });
    expect(out).toContain('role="meter"');
    expect(out).toContain("Goal reached");
  });

  it("hides the button when step is 0, and survives a goal of 0", () => {
    const out = html(PiggyBank, { step: 0, goal: 0, saved: Number.NaN });
    expect(out).not.toContain("bk-pb-add");
    expect(out).not.toContain("NaN");
  });
});
