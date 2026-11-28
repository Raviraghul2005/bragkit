import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { TallyCounter } from "./TallyCounter";
import { meta as exhibit } from "./meta";

describeExhibit(TallyCounter, exhibit, import.meta.url, ["128 at the door", "Count one more"]);

describe("TallyCounter", () => {
  it("shows one wheel per digit, padded", () => {
    const out = html(TallyCounter, { value: 42, digits: 4 });
    expect(out.match(/class="bk-tc-wheel"/g)).toHaveLength(4);
    expect(out).toContain("--bk-d:4");
  });

  it("wraps past the last number the wheels can show", () => {
    expect(html(TallyCounter, { value: 10003, digits: 4, label: "x" })).toContain("3 x");
  });

  it("can hide the reset knob", () => {
    expect(html(TallyCounter, {})).toContain("Reset to zero");
    expect(html(TallyCounter, { noReset: true })).not.toContain("Reset to zero");
  });
});
