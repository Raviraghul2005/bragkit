import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { FolderTabs } from "./FolderTabs";
import { meta as exhibit } from "./meta";

describeExhibit(FolderTabs, exhibit, import.meta.url, ["Overview", "Everything you need to start"]);

describe("FolderTabs", () => {
  it("follows the tabs pattern", () => {
    const out = html(FolderTabs, { defaultValue: "Pricing" });
    expect(out).toContain('role="tablist"');
    expect(out.match(/role="tab"/g)).toHaveLength(3);
    expect(out.match(/aria-selected="true"/g)).toHaveLength(1);
    expect(out.match(/tabindex="0"/gi)).toHaveLength(2);
    expect(out).toContain('role="tabpanel"');
    expect(out).toContain("MIT licence");
  });
});
