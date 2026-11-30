import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { Logbook } from "./Logbook";
import { meta as exhibit } from "./meta";

describeExhibit(Logbook, exhibit, import.meta.url, ["Changelog", "v3.0", "Team accounts"]);

describe("Logbook", () => {
  it("is a section with a heading and an ordered list, all text present", () => {
    const out = html(Logbook, { fresh: 2 });
    expect(out).toContain("<section");
    expect(out).toContain("<h2");
    expect(out).toContain("<ol");
    expect(out.match(/data-typing/g)).toHaveLength(2);
    expect(out).toContain("Fixed the date picker on Safari");
  });
});
