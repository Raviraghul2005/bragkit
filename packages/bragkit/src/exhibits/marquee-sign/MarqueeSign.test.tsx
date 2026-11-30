import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { MarqueeSign } from "./MarqueeSign";
import { meta as exhibit } from "./meta";

describeExhibit(MarqueeSign, exhibit, import.meta.url, ["Now showing: version 3"]);

describe("MarqueeSign", () => {
  it("is a labelled aside, a link only when the address is safe", () => {
    expect(html(MarqueeSign)).toContain("<aside");
    expect(html(MarqueeSign, { href: "/new" })).toContain('href="/new"');
    expect(html(MarqueeSign, { href: "javascript:x" })).not.toContain("javascript:");
  });

  it("shows a close button only when it can close", () => {
    expect(html(MarqueeSign)).not.toContain("Dismiss");
    expect(html(MarqueeSign, { onClose: () => {} })).toContain('aria-label="Dismiss"');
  });
});
