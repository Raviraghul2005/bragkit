import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { RecordPlayer } from "./RecordPlayer";
import { meta as exhibit } from "./meta";

describeExhibit(RecordPlayer, exhibit, import.meta.url, ["Late Night", "The Quiet Hours", "Play Late Night"]);

describe("RecordPlayer", () => {
  it("has a start button that says what it does", () => {
    const out = html(RecordPlayer, { playing: true, title: "X" });
    expect(out).toContain('aria-pressed="true"');
    expect(out).toContain('aria-label="Stop X"');
    expect(out).toContain("data-playing");
  });

  it("puts a cover on the label instead of the title", () => {
    const out = html(RecordPlayer, { cover: "/c.png" });
    expect(out).toContain("/c.png");
    expect(out).not.toContain("bk-rp-label-title");
  });
});
