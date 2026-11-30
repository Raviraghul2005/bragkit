import { describe, expect, it } from "vitest";
import { checkedValues, describeExhibit, html } from "../../internal/testing";
import { PresetButtons } from "./PresetButtons";
import { meta as exhibit } from "./meta";

describeExhibit(PresetButtons, exhibit, import.meta.url, ["Size", "XL"]);

describe("PresetButtons", () => {
  it("is a labelled radio group a form can send", () => {
    const out = html(PresetButtons, { name: "size", defaultValue: "l" });
    expect(out).toContain('role="radiogroup"');
    expect(out).toMatch(/aria-labelledby="[^"]+-label"/);
    expect(out.match(/name="size"/g)).toHaveLength(4);
    expect(checkedValues(out)).toEqual(["l"]);
  });
});
