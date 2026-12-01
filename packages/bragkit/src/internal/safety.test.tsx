import { describe, expect, it } from "vitest";
import { BankCard } from "../exhibits/bank-card/BankCard";
import { Gauge } from "../exhibits/gauge/Gauge";
import { GoalThermometer } from "../exhibits/goal-thermometer/GoalThermometer";
import { MissingPoster } from "../exhibits/missing-poster/MissingPoster";
import { PriceTag } from "../exhibits/price-tag/PriceTag";
import { ProgressJar } from "../exhibits/progress-jar/ProgressJar";
import { Receipt } from "../exhibits/receipt/Receipt";
import { RecordPlayer } from "../exhibits/record-player/RecordPlayer";
import { PaperPlane } from "../exhibits/paper-plane/PaperPlane";
import { cssUrl, fit, money, safeHref, safeSrc } from "./base";
import { html } from "./testing";

describe("link and image addresses", () => {
  it("drops the schemes that run code, however they are written", () => {
    for (const bad of ["javascript:alert(1)", " JavaScript:alert(1)", "java\tscript:alert(1)", "vbscript:x", "data:text/html,<script>"]) {
      expect(safeHref(bad)).toBeUndefined();
    }
    for (const good of ["/shop", "https://example.com/a?b=c", "mailto:a@b.co", "#top", "tel:+441234"]) {
      expect(safeHref(good)).toBe(good);
    }
  });

  it("lets data: pictures through for images only", () => {
    expect(safeSrc("data:image/png;base64,AAAA")).toBe("data:image/png;base64,AAAA");
    expect(safeHref("data:image/png;base64,AAAA")).toBeUndefined();
    expect(safeSrc("javascript:x")).toBeUndefined();
  });

  it("escapes what could end a CSS url()", () => {
    expect(cssUrl('/a.png") ; background: red; ("')).toBe('url("/a.png%22%29 ; background: red; %28%22")');
    expect(cssUrl("javascript:x")).toBeUndefined();
  });

  it("never renders an unsafe link in a component", () => {
    const poster = html(MissingPoster, { links: [{ label: "Home", href: "javascript:alert(1)" }] });
    expect(poster).not.toContain("javascript:");
    const note = html(PaperPlane, { action: { label: "Open", href: "javascript:alert(1)" } });
    expect(note).not.toContain("javascript:");
    const tag = html(PriceTag, { href: "javascript:alert(1)" });
    expect(tag).not.toContain("javascript:");
    const player = html(RecordPlayer, { cover: '/c.png") ; color: red; ("' });
    expect(player).not.toContain("color: red; (&quot;");
  });
});

describe("numbers that are not quite numbers", () => {
  it("puts the sign before the currency", () => {
    expect(money(-5, "$")).toBe("-$5.00");
    expect(money(5, "€", "auto")).toBe("€5");
    expect(money(NaN, "$")).toBe("–");
    expect(html(Receipt, { items: [{ label: "Discount", price: -5 }] })).toContain("-$5.00");
  });

  it("shows no NaN anywhere", () => {
    expect(html(Gauge, { value: NaN })).not.toContain("NaN");
    expect(html(GoalThermometer, { value: NaN, goal: NaN })).not.toContain("NaN");
    expect(html(ProgressJar, { value: NaN, goal: 0 })).not.toContain("NaN");
  });

  it("shrinks long text by its length, never below 0.55", () => {
    expect(fit("$48", 5)).toBe(1);
    expect(fit("$1299.99", 5)).toBeCloseTo(0.63, 2);
    expect(fit("x".repeat(100), 5)).toBe(0.55);
    expect(fit("Fifty percent off", 9, 2)).toBe(1);
  });
});

describe("bank card", () => {
  it("hides a real security code while the number is hidden", () => {
    expect(html(BankCard, { cvv: "123" })).not.toContain("123");
    expect(html(BankCard, { cvv: "123", masked: false })).toContain("123");
  });
});
