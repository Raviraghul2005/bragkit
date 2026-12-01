import { describe, expect, it } from "vitest";
import { checkedValues, describeExhibit, html } from "../../internal/testing";
import { VendingMachine } from "./VendingMachine";
import { meta as exhibit } from "./meta";

describeExhibit(VendingMachine, exhibit, import.meta.url, ["Plans", "Unlimited projects", "Choose Pro"]);

describe("VendingMachine", () => {
  it("is a radio group with the second plan in the tray", () => {
    const out = html(VendingMachine);
    expect(out).toContain('role="radiogroup"');
    expect(checkedValues(out)).toEqual(["Pro"]);
    expect(out).toContain("Custom domain");
  });

  it("puts the plan you ask for in the tray, and only safe links", () => {
    const out = html(VendingMachine, { defaultValue: "Team", plans: [{ name: "Team", price: "$4", href: "javascript:x" }] });
    expect(checkedValues(out)).toEqual(["Team"]);
    expect(out).not.toContain("javascript:");
  });
});
