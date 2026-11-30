import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { TapeMeasure } from "./TapeMeasure";
import { meta as exhibit } from "./meta";

describeExhibit(TapeMeasure, exhibit, import.meta.url, ["Uploading photos", "64%"]);

describe("TapeMeasure", () => {
  it("is a named progress bar", () => {
    const out = html(TapeMeasure, { label: "Setup", value: 3, max: 5, format: (v: number, m: number) => `${v} of ${m}` });
    expect(out).toContain('role="progressbar"');
    expect(out).toContain('aria-label="Setup"');
    expect(out).toContain('aria-valuenow="3"');
    expect(out).toContain('aria-valuetext="3 of 5"');
  });

  it("locks at the end and keeps odd values inside the tape", () => {
    expect(html(TapeMeasure, { value: 120 })).toContain("data-done");
    const nan = html(TapeMeasure, { value: Number.NaN });
    expect(nan).toContain('aria-valuenow="0"');
    expect(nan).not.toContain("NaN");
  });
});
