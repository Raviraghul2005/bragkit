import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { ShoppingBag } from "./ShoppingBag";
import { meta as exhibit } from "./meta";

describeExhibit(ShoppingBag, exhibit, import.meta.url, ["Bag, 2 items"]);

describe("ShoppingBag", () => {
  it("is a link with href and a button without", () => {
    expect(html(ShoppingBag, { href: "/cart" })).toContain('href="/cart"');
    expect(html(ShoppingBag, {})).toContain("<button");
  });

  it("caps the tag at 99+ and marks an empty bag", () => {
    expect(html(ShoppingBag, { count: 140 })).toContain("99+");
    expect(html(ShoppingBag, { count: 0 })).toContain("data-empty");
  });
});
