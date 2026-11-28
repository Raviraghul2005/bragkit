import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { Envelope } from "./Envelope";
import { meta as exhibit } from "./meta";

describeExhibit(Envelope, exhibit, import.meta.url, ["Send message"]);

describe("Envelope", () => {
  it("is a submit button by default", () => {
    expect(html(Envelope, {})).toContain('type="submit"');
    expect(html(Envelope, { type: "button" })).toContain('type="button"');
  });

  it("shows the sealed state when told", () => {
    expect(html(Envelope, {})).not.toContain("data-sealed");
    expect(html(Envelope, { sent: true })).toContain("data-sealed");
  });
});
