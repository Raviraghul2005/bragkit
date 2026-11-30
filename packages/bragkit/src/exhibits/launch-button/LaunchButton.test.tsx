import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { LaunchButton } from "./LaunchButton";
import { meta as exhibit } from "./meta";

describeExhibit(LaunchButton, exhibit, import.meta.url, ["Deploy"]);

describe("LaunchButton", () => {
  it("keeps the button out of reach until the cover is lifted", () => {
    const out = html(LaunchButton);
    expect(out).toContain('aria-label="Lift the safety cover"');
    expect(out).toContain('aria-pressed="false"');
    expect(out).toMatch(/class="bk-lb-button"[^>]*tabindex="-1"/i);
  });

  it("is one plain button without a cover", () => {
    const out = html(LaunchButton, { cover: false });
    expect(out).not.toContain("bk-lb-cover");
    expect(out.match(/<button/g)).toHaveLength(1);
  });
});
