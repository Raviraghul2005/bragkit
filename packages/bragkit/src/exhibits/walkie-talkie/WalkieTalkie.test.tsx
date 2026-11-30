import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { WalkieTalkie } from "./WalkieTalkie";
import { meta as exhibit } from "./meta";

describeExhibit(WalkieTalkie, exhibit, import.meta.url, ["CH 07", "Hold to talk"]);

describe("WalkieTalkie", () => {
  it("is a toggle button that says when it is held", () => {
    expect(html(WalkieTalkie)).toContain('aria-pressed="false"');
    const on = html(WalkieTalkie, { active: true });
    expect(on).toContain('aria-pressed="true"');
    expect(on).toContain("Talking");
  });
});
