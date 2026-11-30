import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { LightSwitch } from "./LightSwitch";
import { meta as exhibit } from "./meta";

describeExhibit(LightSwitch, exhibit, import.meta.url, ["Email notifications", "When someone replies to you"]);

describe("LightSwitch", () => {
  it("is a labelled checkbox with the switch role", () => {
    const out = html(LightSwitch, { label: "Dark mode", name: "dark" });
    expect(out).toContain('role="switch"');
    expect(out).toMatch(/<label[^>]*for="([^"]+)"[^>]*>Dark mode/);
    expect(out).toContain('name="dark"');
    expect(out).not.toContain('checked=""');
  });

  it("starts on when asked", () => {
    expect(html(LightSwitch, { defaultChecked: true })).toContain('checked=""');
  });
});
