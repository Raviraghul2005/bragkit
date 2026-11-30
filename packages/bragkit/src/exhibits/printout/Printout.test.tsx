import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { Printout } from "./Printout";
import { meta as exhibit } from "./meta";

describeExhibit(Printout, exhibit, import.meta.url, ["Here is a short plan", "Week two"]);

describe("Printout", () => {
  it("is a named article, busy while streaming, with one paragraph per block", () => {
    const out = html(Printout, { text: "One\n\nTwo", streaming: true });
    expect(out).toContain("<article");
    expect(out).toContain('aria-label="Answer"');
    expect(out).toContain('aria-busy="true"');
    expect(out.match(/<p /g)).toHaveLength(2);
    expect(out).toContain("bk-po-head");
  });

  it("shows no print head when done", () => {
    expect(html(Printout, { text: "Done" })).not.toContain("bk-po-head");
  });
});
