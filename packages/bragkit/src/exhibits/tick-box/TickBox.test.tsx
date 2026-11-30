import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { TickBox } from "./TickBox";
import { meta as exhibit } from "./meta";

describeExhibit(TickBox, exhibit, import.meta.url, ["Email me when it ships", "One email, no more."]);

describe("TickBox", () => {
  it("is a labelled checkbox a form can send", () => {
    const out = html(TickBox, { name: "terms", required: true });
    expect(out).toContain('type="checkbox"');
    expect(out).toContain('name="terms"');
    expect(out).toContain('required=""');
    expect(out).toMatch(/<label[^>]*for="[^"]+-box"[^>]*>I agree to the terms/);
  });
});
