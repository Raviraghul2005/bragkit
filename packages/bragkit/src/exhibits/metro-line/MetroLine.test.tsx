import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { MetroLine } from "./MetroLine";
import { meta as exhibit } from "./meta";

describeExhibit(MetroLine, exhibit, import.meta.url, ["Cart", "Payment"]);

describe("MetroLine", () => {
  it("marks the current step and the finished ones", () => {
    const out = html(MetroLine, { current: 2 });
    expect(out).toContain("<nav");
    expect(out).toContain("<ol");
    expect(out.match(/aria-current="step"/g)).toHaveLength(1);
    expect(out.match(/, done/g)).toHaveLength(2);
  });

  it("makes finished stations buttons only when it can go back", () => {
    expect(html(MetroLine, { current: 2 })).not.toContain("<button");
    expect(html(MetroLine, { current: 2, onStep: () => {} }).match(/<button/g)).toHaveLength(2);
  });
});
