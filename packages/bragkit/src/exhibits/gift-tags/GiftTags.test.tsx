import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { GiftTags } from "./GiftTags";
import { meta as exhibit } from "./meta";

describeExhibit(GiftTags, exhibit, import.meta.url, ["Skills", "React"]);

describe("GiftTags", () => {
  it("labels the field and gives each tag a remove button", () => {
    const out = html(GiftTags, { defaultValue: ["One", "Two"], name: "t" });
    expect(out).toMatch(/<label[^>]*for="[^"]+-in"/);
    expect(out).toContain('aria-label="Remove One"');
    expect(out).toContain('<input type="hidden" name="t" value="One,Two"/>');
  });

  it("stops taking tags at max", () => {
    expect(html(GiftTags, { defaultValue: ["a", "b"], max: 2 })).toMatch(/class="bk-gt-input"[^>]*disabled=""/);
  });
});
