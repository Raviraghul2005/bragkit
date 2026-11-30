import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { IndexCards } from "./IndexCards";
import { meta as exhibit } from "./meta";

describeExhibit(IndexCards, exhibit, import.meta.url, ["Loading"]);

describe("IndexCards", () => {
  it("is busy and blank while loading", () => {
    const out = html(IndexCards, { loading: true, count: 4 });
    expect(out).toContain('aria-busy="true"');
    expect(out.match(/<li/g)).toHaveLength(4);
    expect(out).not.toContain("Getting started");
  });

  it("shows the cards when loaded", () => {
    const out = html(IndexCards);
    expect(out).not.toContain("aria-busy");
    expect(out).toContain("Getting started");
  });
});
