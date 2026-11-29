import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { BadgeBoard } from "./BadgeBoard";
import { meta as exhibit } from "./meta";

describeExhibit(BadgeBoard, exhibit, import.meta.url, ["Badges", "4 of 8", "Night owl, earned", "Launch day, not yet earned"]);

describe("BadgeBoard", () => {
  it("counts the earned pins and takes a colour per pin", () => {
    const out = html(BadgeBoard, { badges: [{ label: "A", earned: true, color: "#123456" }, { label: "B" }] });
    expect(out).toContain("1 of 2");
    expect(out).toContain("--bk-bb-enamel:#123456");
  });
});
