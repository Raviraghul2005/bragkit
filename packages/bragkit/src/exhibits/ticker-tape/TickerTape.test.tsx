import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { TickerTape } from "./TickerTape";
import { meta as exhibit } from "./meta";

describeExhibit(TickerTape, exhibit, import.meta.url, ["READING YOUR FILE", "Reading your file…"]);

describe("TickerTape", () => {
  it("says Done when it stops", () => {
    const out = html(TickerTape, { active: false });
    expect(out).toContain('role="status"');
    expect(out).toContain(">Done<");
    expect(out).not.toContain("data-active");
  });
});
