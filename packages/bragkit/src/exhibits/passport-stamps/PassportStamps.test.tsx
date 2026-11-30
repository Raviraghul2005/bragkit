import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { PassportStamps } from "./PassportStamps";
import { meta as exhibit } from "./meta";

describeExhibit(PassportStamps, exhibit, import.meta.url, ["Lisbon", "Cape Town", "Departed"]);

describe("PassportStamps", () => {
  it("is a named list with one item per stamp", () => {
    const out = html(PassportStamps, { label: "Trips" });
    expect(out).toContain('aria-label="Trips"');
    expect(out.match(/<li/g)).toHaveLength(4);
  });
});
