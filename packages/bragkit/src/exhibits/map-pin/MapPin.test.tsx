import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { MapPin } from "./MapPin";
import { meta as exhibit } from "./meta";

describeExhibit(MapPin, exhibit, import.meta.url, ["Our studio", "14 Mill Lane"]);

describe("MapPin", () => {
  it("puts the label on the side with more room", () => {
    expect(html(MapPin, { x: 30 })).toContain('data-side="right"');
    expect(html(MapPin, { x: 80 })).toContain('data-side="left"');
  });

  it("makes the label a link only when given href", () => {
    expect(html(MapPin, {})).not.toContain("<a ");
    expect(html(MapPin, { href: "/map" })).toContain('href="/map"');
  });
});
