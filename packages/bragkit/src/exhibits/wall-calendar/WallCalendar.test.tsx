import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { iso, monthGrid, parse, WallCalendar } from "./WallCalendar";
import { meta as exhibit } from "./meta";

describeExhibit(WallCalendar, exhibit, import.meta.url, ["June 2026"]);

describe("dates", () => {
  it("rolls over months and years", () => {
    expect(iso(2026, 11, 32)).toBe("2027-01-01");
    expect(iso(2026, 2, 0)).toBe("2026-02-28");
    expect(parse("2026-06-12")).toEqual([2026, 5, 12]);
    expect(parse("nope")).toBeNull();
  });

  it("starts the grid on the week's first day", () => {
    // 1 June 2026 is a Monday.
    expect(monthGrid(2026, 5, 1)[0]).toBe("2026-06-01");
    expect(monthGrid(2026, 5, 0)[0]).toBe("2026-05-31");
    expect(monthGrid(2026, 5)).toHaveLength(42);
  });
});

describe("WallCalendar", () => {
  it("is a grid of named day buttons with the chosen day marked", () => {
    const out = html(WallCalendar, { defaultValue: "2026-06-12", name: "date" });
    expect(out).toContain('role="grid"');
    expect(out).toMatch(/aria-label="Friday,? 12 June 2026"/);
    expect(out.match(/aria-selected="true"/g)).toHaveLength(1);
    expect(out).toContain('name="date" value="2026-06-12"');
    expect(out.match(/tabindex="0"/gi)).toHaveLength(1);
  });

  it("switches off days outside min and max", () => {
    const out = html(WallCalendar, { defaultValue: "2026-06-12", min: "2026-06-10", max: "2026-06-20" });
    expect(out.match(/class="bk-wc-day"[^>]*disabled=""/g)).toHaveLength(19);
  });

  it("falls back to English for a language tag that is not valid", () => {
    expect(() => html(WallCalendar, { locale: "not a language at all", defaultValue: "2026-06-12" })).not.toThrow();
    expect(html(WallCalendar, { locale: "not a language at all", defaultValue: "2026-06-12" })).toContain("June 2026");
  });
});
