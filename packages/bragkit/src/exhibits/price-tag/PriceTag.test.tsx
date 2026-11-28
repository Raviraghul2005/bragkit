import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { PriceTag } from "./PriceTag";
import { meta as exhibit } from "./meta";

describeExhibit(PriceTag, exhibit, import.meta.url, ["Linen shirt", "$48", "was $64"]);

describe("PriceTag", () => {
  it("shows a sale only when there is an old price", () => {
    expect(html(PriceTag, { price: 10 })).not.toContain("data-sale");
    expect(html(PriceTag, { price: 10, was: 12 })).toContain("data-sale");
  });

  it("is a link when given href, and keeps text prices as they are", () => {
    const out = html(PriceTag, { price: "€12,50", href: "/p" });
    expect(out).toContain('href="/p"');
    expect(out).toContain("€12,50");
  });
});
