import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { FilingCabinet } from "./FilingCabinet";
import { meta as exhibit } from "./meta";

describeExhibit(FilingCabinet, exhibit, import.meta.url, ["Is there a free plan?", "Within 14 days"]);

describe("FilingCabinet", () => {
  it("follows the accordion pattern", () => {
    const out = html(FilingCabinet);
    expect(out.match(/<h3/g)).toHaveLength(3);
    expect(out.match(/aria-expanded="true"/g)).toHaveLength(1);
    expect(out.match(/aria-expanded="false"/g)).toHaveLength(2);
    expect(out.match(/role="region"/g)).toHaveLength(3);
    expect(out.match(/hidden=""/g)).toHaveLength(2);
  });

  it("starts closed when asked, at the heading level asked", () => {
    const out = html(FilingCabinet, { defaultOpen: -1, level: 2 });
    expect(out).not.toContain('aria-expanded="true"');
    expect(out).toContain("<h2");
  });
});
