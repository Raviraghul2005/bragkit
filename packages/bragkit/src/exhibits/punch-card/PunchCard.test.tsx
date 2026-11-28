import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { PunchCard } from "./PunchCard";
import { meta as exhibit } from "./meta";

describeExhibit(PunchCard, exhibit, import.meta.url, ["Ten coffees", "6 of 10 punched"]);

describe("PunchCard", () => {
  it("makes only the next hole a button", () => {
    const out = html(PunchCard, { total: 8, value: 3 });
    expect(out.match(/<button/g)).toHaveLength(1);
    expect(out).toContain('aria-label="Punch hole 4 of 8"');
    expect(out.match(/data-punched/g)).toHaveLength(3);
  });

  it("has no button when full or read-only", () => {
    expect(html(PunchCard, { total: 5, value: 5 })).not.toContain("<button");
    expect(html(PunchCard, { total: 5, value: 1, readOnly: true })).not.toContain("<button");
    expect(html(PunchCard, { total: 5, value: 5 })).toContain("Reward ready");
  });

  it("takes translated words", () => {
    const out = html(PunchCard, { total: 4, value: 1, labels: { punch: "Lochen {n}/{total}" } });
    expect(out).toContain('aria-label="Lochen 2/4"');
  });
});
