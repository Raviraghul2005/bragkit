import { describe, expect, it } from "vitest";
import { checkedValues, describeExhibit, html } from "../../internal/testing";
import { bestSaving, formatMoney, MenuBoard, planId, shownPrice, type PricingPlan } from "./MenuBoard";
import { meta as exhibit } from "./meta";

describeExhibit(MenuBoard, exhibit, import.meta.url, ["Hobby", "Pro", "Enterprise", "Most popular", "Contact sales", "Save 20%"]);

const pro: PricingPlan = { name: "Pro", price: 12, features: ["A"] };

describe("MenuBoard: the pricing table's anatomy", () => {
  it("has every must-have part with no props", () => {
    const out = html(MenuBoard);
    // plan cards with names, prices, periods, descriptions, ticks, a button each, a badge and the switch
    expect(out.match(/class="bk-mb-plan"/g)?.length ?? 0).toBeGreaterThanOrEqual(2);
    expect(out).toContain("<h3");
    expect(out).toContain("$12");
    expect(out).toContain("/ month");
    expect(out).toContain("For freelancers");
    expect(out).toContain("bk-mb-tick");
    expect(out.match(/class="bk-mb-cta"/g)?.length).toBe(3);
    expect(out).toContain("Most popular");
    expect(out).toContain('role="radiogroup"');
    expect(out).toContain("Save 20%");
    expect(checkedValues(out)).toEqual(["monthly"]);
  });

  it("shows yearly prices, the old monthly price struck through and the yearly total", () => {
    const out = html(MenuBoard, { plans: [pro], defaultBilling: "yearly" });
    expect(out).toContain("Was $12");
    expect(out).toContain("<s ");
    expect(out).toContain("Billed yearly as $115.20");
    expect(checkedValues(out)).toEqual(["yearly"]);
  });

  it("uses a plan's own yearly price and works out the saving from it", () => {
    const plans = [{ ...pro, yearlyPrice: 9 }];
    expect(shownPrice(plans[0], "yearly", 20)).toBe(9);
    expect(bestSaving(plans, 20)).toBe(25);
    expect(html(MenuBoard, { plans, billing: "yearly" })).toContain("Save 25%");
  });

  it("formats money for the currency and locale", () => {
    expect(formatMoney(12, "USD", "en-US")).toBe("$12");
    expect(formatMoney(9.5, "EUR", "de-DE")).toBe("9,50 €");
    expect(formatMoney(1200, "INR", "en-IN")).toBe("₹1,200");
    expect(html(MenuBoard, { plans: [pro], currency: "EUR", locale: "de-DE" })).toContain("12 €");
  });

  it("gives a plan with no number a Contact sales button and no period", () => {
    const out = html(MenuBoard, { plans: [{ name: "Enterprise", price: "Custom" }] });
    expect(out).toContain("Custom");
    expect(out).toContain("Contact sales");
    expect(out).not.toContain("/ month");
    // No paid plan, so no switch.
    expect(out).not.toContain("radiogroup");
  });

  it("shows per-seat prices, notes, footnotes and features left out", () => {
    const out = html(MenuBoard, {
      plans: [{ ...pro, perSeat: true, note: "No card needed", features: ["A", { text: "B", included: false }] }],
      footnote: "Taxes may apply.",
    });
    expect(out).toContain("per seat / month");
    expect(out).toContain("No card needed");
    expect(out).toContain("Taxes may apply.");
    expect(out).toContain("Not included: ");
    expect(out).toContain("data-off");
  });

  it("hides the switch when yearlyDiscount is 0 and no plan has a yearly price", () => {
    expect(html(MenuBoard, { plans: [pro], yearlyDiscount: 0 })).not.toContain("radiogroup");
  });

  it("replaces every word through labels", () => {
    const out = html(MenuBoard, {
      plans: [{ ...pro, highlighted: true }],
      labels: { monthly: "Monatlich", yearly: "Jährlich", save: "{percent} % sparen", perMonth: "/ Monat", mostPopular: "Am beliebtesten", getStarted: "Loslegen" },
    });
    for (const w of ["Monatlich", "Jährlich", "20 % sparen", "/ Monat", "Am beliebtesten", "Loslegen"]) expect(out).toContain(w);
  });

  it("links a plan only when its address is safe", () => {
    const out = html(MenuBoard, { plans: [{ ...pro, href: "javascript:alert(1)" }, { name: "B", price: 2, href: "/b" }] });
    expect(out).not.toContain("javascript:");
    expect(out).toContain('href="/b"');
  });

  it("takes the heading level, the layout and the finish", () => {
    const out = html(MenuBoard, { level: 2, layout: "list", finish: "full" });
    expect(out).toContain("<h2");
    expect(out).toContain('data-layout="list"');
    expect(out).toContain('data-finish="full"');
  });

  it("makes ids from names", () => {
    expect(planId({ name: "Pro Max", price: 1 })).toBe("pro-max");
    expect(planId({ id: "p2", name: "Pro", price: 1 })).toBe("p2");
  });

  it("copes with one plan and with twenty", () => {
    expect(html(MenuBoard, { plans: [pro] }).match(/class="bk-mb-plan"/g)?.length).toBe(1);
    const many = Array.from({ length: 20 }, (_, i) => ({ name: `P${i}`, price: i }));
    expect(html(MenuBoard, { plans: many }).match(/class="bk-mb-plan"/g)?.length).toBe(20);
  });
});
