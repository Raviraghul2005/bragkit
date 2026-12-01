import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { LuggageTag } from "./LuggageTag";
import { meta as exhibit } from "./meta";

describeExhibit(LuggageTag, exhibit, import.meta.url, ["Lisbon", "Tokyo", "Booking BK-1027"]);

describe("LuggageTag", () => {
  it("is one button that says which side shows", () => {
    expect(html(LuggageTag, {})).toContain('aria-pressed="false"');
    expect(html(LuggageTag, { flipped: true })).toContain('data-side="back"');
  });
});
