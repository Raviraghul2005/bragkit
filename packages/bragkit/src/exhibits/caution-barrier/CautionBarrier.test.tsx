import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { CautionBarrier } from "./CautionBarrier";
import { meta as exhibit } from "./meta";

describeExhibit(CautionBarrier, exhibit, import.meta.url, ["Scheduled maintenance"]);

describe("CautionBarrier", () => {
  it("is a status message, an alert when urgent, and nothing when closed", () => {
    expect(html(CautionBarrier)).toContain('role="status"');
    expect(html(CautionBarrier, { urgency: "assertive" })).toContain('role="alert"');
    expect(html(CautionBarrier, { open: false })).toBe("");
  });

  it("shows a close button only when it can close", () => {
    expect(html(CautionBarrier)).not.toContain("Dismiss");
    expect(html(CautionBarrier, { onClose: () => {} })).toContain('aria-label="Dismiss"');
  });
});
