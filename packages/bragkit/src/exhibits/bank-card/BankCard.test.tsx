import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { BankCard, cardGroups } from "./BankCard";
import { meta as exhibit } from "./meta";

describeExhibit(BankCard, exhibit, import.meta.url, ["Everyday", "4821", "A. Customer"]);

describe("cardGroups", () => {
  it("hides all but the last four digits", () => {
    expect(cardGroups("4111 1111 1111 4821")).toEqual(["••••", "••••", "••••", "4821"]);
    expect(cardGroups("4821")).toEqual(["••••", "••••", "••••", "4821"]);
    expect(cardGroups("4111111111114821", false)).toEqual(["4111", "1111", "1111", "4821"]);
  });
});

describe("BankCard", () => {
  it("never prints more than the last four by default", () => {
    expect(html(BankCard, { number: "4111111111114821" })).not.toContain("4111");
  });
});
