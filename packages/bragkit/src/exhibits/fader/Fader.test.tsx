import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { Fader } from "./Fader";
import { meta as exhibit } from "./meta";

describeExhibit(Fader, exhibit, import.meta.url, ["Volume", "70%"]);

describe("Fader", () => {
  it("is a labelled range input that a form can send", () => {
    const out = html(Fader, { name: "vol", min: 0, max: 10, step: 2, defaultValue: 4 });
    expect(out).toContain('type="range"');
    expect(out).toContain('name="vol"');
    expect(out).toContain('value="4"');
    expect(out).toMatch(/<label[^>]*for="[^"]+-range"/);
    expect(out).toContain("--bk-fd-share:0.4");
  });

  it("keeps the value inside the range", () => {
    expect(html(Fader, { value: 400 })).toContain('value="100"');
  });
});
