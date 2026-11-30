import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { FilmStrip } from "./FilmStrip";
import { meta as exhibit } from "./meta";

describeExhibit(FilmStrip, exhibit, import.meta.url, ["Harbour at dawn", "City lights"]);

describe("FilmStrip", () => {
  it("describes every frame, picture or drawn", () => {
    const out = html(FilmStrip, { frames: [{ caption: "A", src: "/a.jpg" }, { caption: "B" }] });
    expect(out).toContain('alt="A"');
    expect(out).toContain('aria-label="B"');
  });

  it("drops unsafe links and pictures", () => {
    const out = html(FilmStrip, { frames: [{ caption: "A", src: "javascript:x", href: "javascript:y" }] });
    expect(out).not.toContain("javascript:");
  });
});
