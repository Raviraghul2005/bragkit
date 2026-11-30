import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { Padlock, strength } from "./Padlock";
import { meta as exhibit } from "./meta";

describeExhibit(Padlock, exhibit, import.meta.url, ["Password"]);

describe("strength", () => {
  it("grows with length and variety", () => {
    expect(strength("")).toBe(0);
    expect(strength("abc")).toBe(1);
    expect(strength("aaaaaaaaaaaaaa")).toBe(1);
    expect(strength("password123")).toBe(1);
    expect(strength("tulipsrise")).toBe(1);
    expect(strength("tulips-rise")).toBe(2);
    expect(strength("Tulips-rise-7")).toBe(4);
  });
});

describe("Padlock", () => {
  it("is a labelled password field with a show button", () => {
    const out = html(Padlock, { name: "pw" });
    expect(out).toContain('type="password"');
    expect(out).toMatch(/autocomplete="new-password"/i);
    expect(out).toMatch(/<label[^>]*for="[^"]+-pw"/);
    expect(out).toContain('aria-label="Show password"');
    expect(out).toContain('data-score="0"');
  });

  it("uses your own checker when given", () => {
    expect(html(Padlock, { defaultValue: "x", score: () => 4 })).toContain('data-score="4"');
  });
});
