import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { WaxSeal } from "./WaxSeal";
import { meta as exhibit } from "./meta";

describeExhibit(WaxSeal, exhibit, import.meta.url, ["128"]);

describe("WaxSeal", () => {
  it("is a toggle button named with the count", () => {
    const out = html(WaxSeal, { count: 12 });
    expect(out).toContain('aria-pressed="false"');
    expect(out).toContain('aria-label="Like, 12"');
  });

  it("starts pressed when asked, without a count", () => {
    const out = html(WaxSeal, { defaultPressed: true });
    expect(out).toContain('aria-pressed="true"');
    expect(out).toContain('aria-label="Like"');
    expect(out).not.toContain("bk-ws-count");
  });
});
