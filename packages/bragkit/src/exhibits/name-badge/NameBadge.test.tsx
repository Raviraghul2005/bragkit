import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { NameBadge } from "./NameBadge";
import { meta as exhibit } from "./meta";

describeExhibit(NameBadge, exhibit, import.meta.url, ["Sam", "Rivera", "Northwind", "Speaker"]);

describe("NameBadge", () => {
  it("prints only what it is given", () => {
    const out = html(NameBadge, { name: "Lee", kind: "" });
    expect(out).toContain("Lee");
    expect(out).not.toContain("bk-nb-work");
    expect(out).not.toContain("bk-nb-kind");
  });
});
