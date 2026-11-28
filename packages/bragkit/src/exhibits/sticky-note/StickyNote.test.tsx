import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { StickyNote } from "./StickyNote";
import { meta as exhibit } from "./meta";

describeExhibit(StickyNote, exhibit, import.meta.url, ["Saved", "Your changes are live.", "View the page"]);

describe("StickyNote", () => {
  it("renders nothing when closed", () => {
    expect(html(StickyNote, { open: false })).toBe("");
  });

  it("is a status message with a close button unless persistent", () => {
    const out = html(StickyNote, { message: "Hi" });
    expect(out).toContain('role="status"');
    expect(out).toContain('aria-label="Dismiss"');
    expect(html(StickyNote, { persistent: true })).not.toContain("bk-sn-close");
    expect(html(StickyNote, { urgency: "assertive" })).toContain('role="alert"');
  });
});
