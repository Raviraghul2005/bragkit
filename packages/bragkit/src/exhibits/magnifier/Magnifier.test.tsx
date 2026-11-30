import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { Magnifier } from "./Magnifier";
import { meta as exhibit } from "./meta";

describeExhibit(Magnifier, exhibit, import.meta.url, ["wool socks"]);

describe("Magnifier", () => {
  it("is a search form with a labelled search field", () => {
    const out = html(Magnifier);
    expect(out).toContain('role="search"');
    expect(out).toContain('type="search"');
    expect(out).toContain('name="q"');
    expect(out).toMatch(/<label[^>]*for="[^"]+-q"/);
  });
});
