import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { EmptyBox } from "./EmptyBox";
import { meta as exhibit } from "./meta";

describeExhibit(EmptyBox, exhibit, import.meta.url, ["No orders yet", "Start shopping"]);

describe("EmptyBox", () => {
  it("renders the heading level and the kind of action it is given", () => {
    expect(html(EmptyBox, {})).toContain("<h2");
    expect(html(EmptyBox, { action: { label: "Add" } })).toContain("<button");
    expect(html(EmptyBox, { action: { label: "Go", href: "/x" } })).toContain('href="/x"');
  });
});
