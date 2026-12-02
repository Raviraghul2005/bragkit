import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { CombinationLock } from "./CombinationLock";
import { meta as exhibit } from "./meta";

describeExhibit(CombinationLock, exhibit, import.meta.url, ["Enter the code", "We sent a code to sam@example.com."]);

describe("CombinationLock: the code input's anatomy", () => {
  it("is one labelled input that phones can fill from a text message, with a box per digit", () => {
    const out = html(CombinationLock, { name: "otp", length: 4 });
    expect(out).toMatch(/autocomplete="one-time-code"/i);
    expect(out).toMatch(/inputmode="numeric"/i);
    expect(out).toMatch(/maxlength="4"/i);
    expect(out.match(/class="bk-cl-roller"/g)).toHaveLength(4);
    expect(out).toMatch(/<label class="bk-cl-label" for="[^"]+-code">Enter the code<\/label>/);
    expect(out).toContain('name="otp"');
  });

  it("rolls each box to its digit and keeps only digits", () => {
    const out = html(CombinationLock, { value: "4a9", length: 4 });
    expect(out).toContain('value="49"');
    expect(out).toContain("--bk-cl-at:5");
    expect(out).toContain("--bk-cl-at:10");
  });

  it("takes letters, in capitals, with a text keyboard", () => {
    const out = html(CombinationLock, { value: "ab-1c", charset: "letters", length: 4 });
    expect(out).toContain('value="ABC"');
    expect(out).toMatch(/inputmode="text"/i);
    expect(html(CombinationLock, { value: "a1-b2", charset: "both" })).toContain('value="A1B2"');
  });

  it("masks the characters when asked", () => {
    const out = html(CombinationLock, { value: "12", mask: true });
    expect(out).toContain("•");
    expect(out).not.toMatch(/<span>1<\/span>/);
  });

  it("shows the error, marks the input invalid and describes it", () => {
    const out = html(CombinationLock, { error: "That code has expired." });
    expect(out).toContain('data-status="wrong"');
    expect(out).toContain('aria-invalid="true"');
    expect(out).toContain('role="alert"');
    expect(out).toContain("That code has expired.");
    expect(out).toMatch(/aria-describedby="[^"]*-msg"/);
  });

  it("says when the code is right", () => {
    const out = html(CombinationLock, { status: "open" });
    expect(out).toContain('data-status="open"');
    expect(out).toContain("Code accepted");
  });

  it("splits six and eight in the middle, and not four", () => {
    expect(html(CombinationLock, { length: 6 }).match(/data-split/g)).toHaveLength(1);
    expect(html(CombinationLock, { length: 4 })).not.toContain("data-split");
    expect(html(CombinationLock, { length: 6, split: false })).not.toContain("data-split");
  });

  it("shows a resend button only with onResend", () => {
    expect(html(CombinationLock)).not.toContain("Resend");
    expect(html(CombinationLock, { onResend: () => {} })).toContain("Resend code");
    expect(html(CombinationLock, { onResend: () => {}, resend: false })).not.toContain("Resend");
  });

  it("says where the code went, unless given its own line", () => {
    expect(html(CombinationLock, { sentTo: "+44 7700 900123" })).toContain("We sent a code to +44 7700 900123.");
    expect(html(CombinationLock, { sentTo: "a@b.co", description: "Check your inbox." })).toContain("Check your inbox.");
    expect(html(CombinationLock, { sentTo: "a@b.co", description: "Check your inbox." })).not.toContain("We sent");
    expect(html(CombinationLock, { label: "PIN" })).toContain(">PIN</label>");
  });

  it("replaces every word through labels", () => {
    const out = html(CombinationLock, { onResend: () => {}, status: "open", labels: { label: "Bestätigungscode", open: "Angenommen", resend: "Erneut senden" } });
    for (const w of ["Bestätigungscode", "Angenommen", "Erneut senden"]) expect(out).toContain(w);
  });
});
