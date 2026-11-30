import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { ScratchCard } from "./ScratchCard";
import { meta as exhibit } from "./meta";

describeExhibit(ScratchCard, exhibit, import.meta.url, ["Scratch to win", "Free shipping"]);

describe("ScratchCard", () => {
  it("hides the prize from screen readers until it is revealed", () => {
    expect(html(ScratchCard, { prize: "10% off" })).toContain('aria-hidden="true"');
    const open = html(ScratchCard, { prize: "10% off", revealed: true });
    expect(open).toContain('aria-hidden="false"');
    expect(open).not.toContain("bk-sc-canvas");
  });
});
