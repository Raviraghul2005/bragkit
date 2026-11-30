import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { LabelMaker } from "./LabelMaker";
import { meta as exhibit } from "./meta";

describeExhibit(LabelMaker, exhibit, import.meta.url, ["One import each", "Your site only loads what you use."]);

describe("LabelMaker", () => {
  it("is a list, each label starting after the letters before it", () => {
    const out = html(LabelMaker, { items: [{ label: "Abc" }, { label: "De" }] });
    expect(out).toMatch(/^<ul/);
    expect(out).toContain("--bk-lm-start:0");
    expect(out).toContain("--bk-lm-start:3");
  });
});
