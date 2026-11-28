import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { Clipboard } from "./Clipboard";
import { meta as exhibit } from "./meta";

describeExhibit(Clipboard, exhibit, import.meta.url, ["Getting started", "2 of 4 done", "Takes a minute"]);

describe("Clipboard", () => {
  it("uses real checkboxes", () => {
    const out = html(Clipboard, { items: [{ label: "A", done: true }, { label: "B" }] });
    expect(out.match(/type="checkbox"/g)).toHaveLength(2);
    expect(out.match(/checked=""/g)).toHaveLength(1);
  });

  it("says all done at the end, and can be read-only", () => {
    expect(html(Clipboard, { items: [{ label: "A", done: true }] })).toContain("All done");
    expect(html(Clipboard, { readOnly: true })).toContain("disabled");
  });
});
