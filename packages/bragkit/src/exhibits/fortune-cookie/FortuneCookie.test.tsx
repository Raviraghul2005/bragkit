import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { FortuneCookie } from "./FortuneCookie";
import { meta as exhibit } from "./meta";

describeExhibit(FortuneCookie, exhibit, import.meta.url, ["We use cookies", "Accept", "Decline", "Read more"]);

describe("FortuneCookie", () => {
  it("is a named region with two buttons, decline first", () => {
    const out = html(FortuneCookie);
    expect(out).toContain("<section");
    expect(out).toContain('aria-label="Cookie consent"');
    const buttons = out.match(/<button[^>]*>[^<]*<\/button>/g) ?? [];
    expect(buttons.map((b) => b.replace(/<[^>]+>/g, ""))).toEqual(["Decline", "Accept", "Settings"]);
  });

  it("drops an unsafe policy link", () => {
    expect(html(FortuneCookie, { policyHref: "javascript:alert(1)" })).not.toContain("Read more");
  });

  it("gives Decline and Accept the same class of button: equally easy", () => {
    const out = html(FortuneCookie);
    expect(out).toContain('class="bk-fc-decline"');
    expect(out).toContain('class="bk-fc-accept"');
  });

  it("hides Settings when there are no purposes, and sits in a corner when asked", () => {
    expect(html(FortuneCookie, { categories: [] })).not.toContain("Settings");
    expect(html(FortuneCookie, { position: "bottom-left" })).toContain('data-position="bottom-left"');
  });
});
