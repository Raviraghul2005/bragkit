import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { Typewriter } from "./Typewriter";
import { meta as exhibit } from "./meta";

describeExhibit(Typewriter, exhibit, import.meta.url, ["Your order is on its way."]);

describe("Typewriter", () => {
  it("renders the finished text on the server, for readers and for layout", () => {
    const out = html(Typewriter, { text: "Hello\nworld" });
    expect(out.match(/Hello\nworld/g)?.length).toBe(3);
    expect(out).not.toContain("data-typing");
  });
});
