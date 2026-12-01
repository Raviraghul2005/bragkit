import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { morse, Telegraph } from "./Telegraph";
import { meta as exhibit } from "./meta";

describeExhibit(Telegraph, exhibit, import.meta.url, ["Message", "Ask anything", "Enter to send"]);

describe("Telegraph", () => {
  it("spells the start of a message in Morse", () => {
    expect(morse("SOS")).toBe("···  –––  ···");
    expect(morse("hi there", 2)).toBe("····  ··");
  });

  it("is a form with a labelled textarea and a send button that waits for text", () => {
    const out = html(Telegraph, { name: "q" });
    expect(out).toContain("<form");
    expect(out).toMatch(/<label[^>]*for="[^"]+-msg"/);
    expect(out).toContain('name="q"');
    expect(out).toMatch(/type="submit"[^>]*disabled=""/);
    expect(html(Telegraph, { defaultValue: "hello" })).not.toMatch(/type="submit"[^>]*disabled=""/);
  });

  it("becomes Stop while busy, only when there is an onStop", () => {
    expect(html(Telegraph, { busy: true, defaultValue: "x" })).toMatch(/type="submit"[^>]*disabled=""[^>]*aria-label="Stop"|aria-label="Stop"[^>]*disabled=""|disabled=""[^>]*aria-label="Stop"/);
    expect(html(Telegraph, { busy: true, onStop: () => {} })).toMatch(/aria-label="Stop"/);
    expect(html(Telegraph, { busy: true, onStop: () => {} })).not.toMatch(/type="submit"[^>]*disabled=""/);
  });

  it("adds an attach button, a toolbar and a count near the limit", () => {
    const out = html(Telegraph, { onAttach: () => {}, defaultValue: "abcdefghi", maxLength: 10 });
    expect(out).toContain('aria-label="Attach a file"');
    expect(out).toContain("9 / 10");
    expect(html(Telegraph, { defaultValue: "ab", maxLength: 10 })).not.toContain("/ 10");
  });

  it("describes the textarea with the hint, which can be hidden", () => {
    expect(html(Telegraph)).toMatch(/aria-describedby="[^"]+-hint"/);
    expect(html(Telegraph, { labels: { hint: "" } })).not.toContain("aria-describedby");
  });
});
