import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { PaperPlane } from "./PaperPlane";
import { meta as exhibit } from "./meta";

describeExhibit(PaperPlane, exhibit, import.meta.url, ["Message sent", "We&#x27;ll reply within a day.".replace("&#x27;", "'")]);

describe("PaperPlane", () => {
  it("is a status message with a named close button", () => {
    const out = html(PaperPlane, { message: "Saved" });
    expect(out).toContain('role="status"');
    expect(out).toContain('aria-label="Dismiss"');
  });

  it("interrupts when urgent, and draws nothing when closed", () => {
    expect(html(PaperPlane, { urgency: "assertive" })).toContain('role="alert"');
    expect(html(PaperPlane, { open: false })).toBe("");
  });
});
