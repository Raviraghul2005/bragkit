import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { BoardingPass } from "./BoardingPass";
import { meta as exhibit } from "./meta";

describeExhibit(BoardingPass, exhibit, import.meta.url, ["LIS", "NRT", "Lisbon to Tokyo", "B12"]);

describe("BoardingPass", () => {
  it("prints only the facts it is given", () => {
    const out = html(BoardingPass, { gate: undefined, boards: undefined, passenger: "", date: "" });
    expect(out).not.toContain(">Gate<");
    expect(out).not.toContain(">Passenger<");
    expect(out).toContain(">Seat<");
  });

  it("is a link when given href", () => {
    expect(html(BoardingPass, { href: "/trip" })).toContain('href="/trip"');
  });
});

describe("BoardingPass variant", () => {
  it("marks the compact layout on its root", () => {
    expect(html(BoardingPass, {})).toContain('data-variant="full"');
    expect(html(BoardingPass, { variant: "compact" })).toContain('data-variant="compact"');
  });

  it("prints the airline, the class and the departure time, and a QR code or no code when asked", () => {
    const out = html(BoardingPass, { airline: "Northwind Air", cabin: "Business", departs: "08:10" });
    expect(out).toContain("Northwind Air");
    expect(out).toContain("Business");
    expect(out).toContain("08:10");
    expect(out).toContain("bk-bp-code");
    expect(html(BoardingPass, { code: "qr" })).toContain("bk-bp-qr");
    expect(html(BoardingPass, { code: "none" })).not.toMatch(/bk-bp-(code|qr)/);
  });
});
