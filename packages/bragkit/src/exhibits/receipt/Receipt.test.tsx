import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { Receipt } from "./Receipt";
import { meta as exhibit } from "./meta";

describeExhibit(Receipt, exhibit, import.meta.url, ["Corner Shop", "Almond croissant", "$6.80", "$12.17"]);

describe("Receipt", () => {
  it("adds up the items and the tax", () => {
    const out = html(Receipt, { items: [{ label: "A", qty: 3, price: 2 }, { label: "B", price: 1.5 }], tax: 1 });
    expect(out).toContain("$7.50");
    expect(out).toContain("$8.50");
  });

  it("uses a total and a format it is given", () => {
    const out = html(Receipt, { items: [{ label: "A", price: 5 }], total: "Paid", format: (n: number) => `${n} EUR` });
    expect(out).toContain("5 EUR");
    expect(out).toContain("Paid");
  });
});
