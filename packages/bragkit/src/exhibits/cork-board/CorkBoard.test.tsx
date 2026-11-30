import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { CorkBoard } from "./CorkBoard";
import { meta as exhibit } from "./meta";

describeExhibit(CorkBoard, exhibit, import.meta.url, ["What people say".replace("What people say", "Priya")]);

describe("CorkBoard", () => {
  it("is a named section of quotes with their authors", () => {
    const out = html(CorkBoard, { notes: [{ quote: "Nice.", name: "Ana", role: "Baker" }] });
    expect(out).toContain('aria-label="What people say"');
    expect(out).toContain("<blockquote");
    expect(out).toContain("<figcaption");
    expect(out).toContain("Baker");
  });
});
