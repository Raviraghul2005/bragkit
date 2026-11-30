import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { morse, Telegraph } from "./Telegraph";
import { meta as exhibit } from "./meta";

describeExhibit(Telegraph, exhibit, import.meta.url, ["Message"]);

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
});
