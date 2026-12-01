import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { Cassette } from "./Cassette";
import { meta as exhibit } from "./meta";

describeExhibit(Cassette, exhibit, import.meta.url, ["Summer mix", "15:45 / 45:00", "Play Summer mix"]);

describe("Cassette", () => {
  it("is a toggle button that says what it will do", () => {
    expect(html(Cassette, {})).toContain('aria-pressed="false"');
    const on = html(Cassette, { playing: true, title: "Show" });
    expect(on).toContain('aria-pressed="true"');
    expect(on).toContain('aria-label="Pause Show"');
  });

  it("keeps the progress between 0 and 1", () => {
    expect(html(Cassette, { progress: 3 })).toContain("--bk-cs-p:1");
    expect(html(Cassette, { progress: -1 })).toContain("--bk-cs-p:0");
  });
});
