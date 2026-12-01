import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { TallyCounter } from "./TallyCounter";
import { meta as exhibit } from "./meta";

describeExhibit(TallyCounter, exhibit, import.meta.url, ["Guests", "One less", "One more", "people"]);

describe("TallyCounter: the stepper's anatomy", () => {
  it("is minus, a labelled number input and plus", () => {
    const out = html(TallyCounter, { name: "qty" });
    expect(out).toContain('aria-label="One less"');
    expect(out).toContain('aria-label="One more"');
    expect(out).toMatch(/<label class="bk-tc-label" for="[^"]+-n">Quantity<\/label>/);
    expect(out).toContain('role="spinbutton"');
    expect(out).toContain('aria-valuenow="0"');
    expect(out).toContain('name="qty"');
    expect(out).toMatch(/inputmode="numeric"/i);
  });

  it("keeps min, max and step, and switches the buttons off at the ends", () => {
    const low = html(TallyCounter, { defaultValue: 1, min: 1, max: 3 });
    expect(low).toMatch(/aria-label="One less"[^>]*disabled=""/);
    const high = html(TallyCounter, { value: 7, min: 0, max: 5 });
    expect(high).toContain('aria-valuenow="5"');
    expect(high).toMatch(/aria-label="One more"[^>]*disabled=""/);
    expect(html(TallyCounter, { value: 7, step: 5, max: 100 })).toContain('aria-valuenow="5"');
  });

  it("rolls each digit to its wheel, without leading zeros in subtle", () => {
    const out = html(TallyCounter, { value: 42, max: 9999 });
    expect(out.match(/class="bk-tc-wheel"/g)).toHaveLength(4);
    expect(out.match(/data-lead="true"/g)).toHaveLength(2);
    expect(out).toContain("--bk-d:4");
    expect(out).toContain("--bk-d:2");
  });

  it("shows negative numbers", () => {
    const out = html(TallyCounter, { value: -3, min: -10 });
    expect(out).toContain("bk-tc-sign");
    expect(out).toContain('aria-valuenow="-3"');
  });

  it("reads the unit with the number", () => {
    expect(html(TallyCounter, { value: 4, unit: "seats" })).toContain('aria-valuetext="4 seats"');
  });

  it("shows a reset button only when asked", () => {
    expect(html(TallyCounter, {})).not.toContain(">Reset<");
    expect(html(TallyCounter, { reset: true, value: 3 })).toContain(">Reset<");
  });

  it("labels itself without a visible label", () => {
    expect(html(TallyCounter, { label: "", unit: "tickets" })).toContain('aria-label="tickets"');
  });
});
