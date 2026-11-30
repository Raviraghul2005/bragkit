import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { RubberStamp } from "./RubberStamp";
import { meta as exhibit } from "./meta";

describeExhibit(RubberStamp, exhibit, import.meta.url, ["npm i bragkit"]);

describe("RubberStamp", () => {
  it("is one button named for what it copies", () => {
    const out = html(RubberStamp, { text: "pnpm add bragkit" });
    expect(out.match(/<button/g)).toHaveLength(1);
    expect(out).toContain('aria-label="Copy pnpm add bragkit"');
  });

  it("leaves the paper clean until pressed", () => {
    expect(html(RubberStamp)).not.toContain("bk-rs-ink");
  });
});
