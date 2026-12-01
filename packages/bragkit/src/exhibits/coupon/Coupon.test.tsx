import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { Coupon } from "./Coupon";
import { meta as exhibit } from "./meta";

describeExhibit(Coupon, exhibit, import.meta.url, ["20% off", "SPRING20", "Ends 30 April"]);

describe("Coupon", () => {
  it("is one button that names its code", () => {
    const out = html(Coupon, { code: "HELLO" });
    expect(out.match(/<button/g)).toHaveLength(1);
    expect(out).toContain('<span class="bk-sr">Cut out and copy the code HELLO. </span>');
  });

  it("starts cut out when told", () => {
    expect(html(Coupon, {})).toContain('data-state="rest"');
    expect(html(Coupon, { cut: true })).toContain('data-state="cut"');
  });
});
