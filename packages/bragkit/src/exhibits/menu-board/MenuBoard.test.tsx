import { describe, expect, it } from "vitest";
import { checkedValues, describeExhibit, html } from "../../internal/testing";
import { boardPrice, MenuBoard } from "./MenuBoard";
import { meta as exhibit } from "./meta";

describeExhibit(MenuBoard, exhibit, import.meta.url, ["Pricing", "Hobby", "$9/mo"]);

describe("MenuBoard", () => {
  it("puts the currency before numbers only", () => {
    expect(boardPrice("12", "€")).toBe("€12");
    expect(boardPrice("Free", "€")).toBe("Free");
  });

  it("shows the yearly prices when asked", () => {
    const out = html(MenuBoard, { period: "yearly" });
    expect(out).toContain("$120/yr");
    expect(checkedValues(out)).toEqual(["yearly"]);
  });

  it("links a plan only when its address is safe", () => {
    const out = html(MenuBoard, {
      plans: [
        { name: "A", monthly: "1", yearly: "10", href: "javascript:alert(1)" },
        { name: "B", monthly: "2", yearly: "20", href: "/b" },
      ],
    });
    expect(out).not.toContain("javascript:");
    expect(out).toContain('href="/b"');
  });
});
