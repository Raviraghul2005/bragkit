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

  it("has an icon by kind, and reads errors at once", () => {
    expect(html(PaperPlane, {})).toContain('data-kind="success"');
    expect(html(PaperPlane, { kind: "error" })).toContain('role="alert"');
    expect(html(PaperPlane, { kind: "info" })).toContain('role="status"');
    expect(html(PaperPlane, { kind: "warning" })).toContain("bk-pp-icon");
  });

  it("shows an action as a button, or a link", () => {
    expect(html(PaperPlane, { action: { label: "Undo" } })).toMatch(/<button type="button" class="bk-pp-action">Undo<\/button>/);
    expect(html(PaperPlane, { action: { label: "View", href: "/inbox" } })).toContain('href="/inbox"');
  });

  it("sits in a corner when asked", () => {
    expect(html(PaperPlane, { position: "bottom-right" })).toContain('data-position="bottom-right"');
    expect(html(PaperPlane, {})).not.toContain("data-position");
  });
});

