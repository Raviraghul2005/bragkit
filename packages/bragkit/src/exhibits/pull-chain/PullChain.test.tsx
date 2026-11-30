import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { PullChain } from "./PullChain";
import { meta as exhibit } from "./meta";

describeExhibit(PullChain, exhibit, import.meta.url, []);

describe("PullChain", () => {
  it("is a real checkbox with the switch role", () => {
    const out = html(PullChain, { name: "light", label: "Lamp" });
    expect(out).toContain('type="checkbox"');
    expect(out).toContain('role="switch"');
    expect(out).toContain('aria-label="Lamp"');
    expect(out).toContain('name="light"');
    expect(out).toContain('checked=""');
  });

  it("starts off when asked", () => {
    const out = html(PullChain, { defaultChecked: false });
    expect(out).not.toContain('checked=""');
    expect(out).not.toContain("data-on");
  });
});
