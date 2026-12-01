import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { Kettle } from "./Kettle";
import { meta as exhibit } from "./meta";

describeExhibit(Kettle, exhibit, import.meta.url, ["Getting your files"]);

describe("Kettle", () => {
  it("is a busy status until done", () => {
    const busy = html(Kettle, {});
    expect(busy).toContain('role="status"');
    expect(busy).toContain('aria-busy="true"');
    const done = html(Kettle, { done: true, doneLabel: "Ready" });
    expect(done).toContain('aria-busy="false"');
    expect(done).toContain("Ready");
    expect(done).not.toContain("data-whistle");
  });
});
