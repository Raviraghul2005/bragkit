import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { RsvpCard } from "./RsvpCard";
import { meta as exhibit } from "./meta";

describeExhibit(RsvpCard, exhibit, import.meta.url, ["Launch party", "Attending"]);

describe("RsvpCard", () => {
  it("is a group of real radio buttons that a form can send", () => {
    const out = html(RsvpCard, { name: "rsvp", required: true, defaultValue: "maybe" });
    expect(out.match(/type="radio"/g)).toHaveLength(3);
    expect(out.match(/name="rsvp"/g)).toHaveLength(3);
    expect(out.match(/<input[^>]*value="maybe"[^>]*>/)?.[0]).toContain('checked=""');
    expect(out.match(/checked=""/g)).toHaveLength(1);
    expect(out).toContain('role="radiogroup"');
  });

  it("shows no stamp until an answer is chosen", () => {
    expect(html(RsvpCard)).not.toContain("bk-rv-stamp");
  });
});
