import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { SlideProjector } from "./SlideProjector";
import { meta as exhibit } from "./meta";

describeExhibit(SlideProjector, exhibit, import.meta.url, ["Summer, 1974"]);

describe("SlideProjector", () => {
  it("is a carousel with named buttons and a spoken position", () => {
    const out = html(SlideProjector, { defaultValue: 1 });
    expect(out).toContain('aria-roledescription="carousel"');
    expect(out).toContain('aria-label="Next slide"');
    expect(out).toContain("Slide 2 of 4: The lake house");
  });

  it("wraps the index and drops unsafe pictures", () => {
    expect(html(SlideProjector, { value: 5 })).toContain("Slide 2 of 4");
    expect(html(SlideProjector, { slides: [{ caption: "x", src: "javascript:y" }] })).not.toContain("javascript:");
  });
});
