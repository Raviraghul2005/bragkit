import { describe, expect, it } from "vitest";
import { checkedValues, describeExhibit, html } from "../../internal/testing";
import { StarStickers } from "./StarStickers";
import { meta as exhibit } from "./meta";

describeExhibit(StarStickers, exhibit, import.meta.url, ["Rating"]);

describe("StarStickers", () => {
  it("is a labelled group of named star radio buttons", () => {
    const out = html(StarStickers, { defaultValue: 3, name: "r" });
    expect(out).toContain('role="radiogroup"');
    expect(out).toContain('aria-label="3 of 5 stars"');
    expect(checkedValues(out)).toEqual(["3"]);
    expect(out.match(/bk-ss-star"/g)).toHaveLength(3);
  });

  it("keeps max between 3 and 10", () => {
    expect(html(StarStickers, { max: 20 }).match(/type="radio"/g)).toHaveLength(10);
  });
});
