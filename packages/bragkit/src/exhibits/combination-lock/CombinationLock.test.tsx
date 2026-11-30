import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { CombinationLock } from "./CombinationLock";
import { meta as exhibit } from "./meta";

describeExhibit(CombinationLock, exhibit, import.meta.url, []);

describe("CombinationLock", () => {
  it("is one numeric input that phones can fill from a text message", () => {
    const out = html(CombinationLock, { name: "otp", length: 4 });
    expect(out).toMatch(/autocomplete="one-time-code"/i);
    expect(out).toMatch(/inputmode="numeric"/i);
    expect(out).toMatch(/maxlength="4"/i);
    expect(out.match(/bk-cl-roller"/g)).toHaveLength(4);
  });

  it("turns each roller to its digit and keeps only digits", () => {
    const out = html(CombinationLock, { value: "4a9", length: 4 });
    expect(out).toContain('value="49"');
    expect(out).toContain("--bk-cl-at:5");
    expect(out).toContain("--bk-cl-at:10");
  });

  it("opens when told", () => {
    expect(html(CombinationLock, { status: "open" })).toContain('data-status="open"');
  });
});
