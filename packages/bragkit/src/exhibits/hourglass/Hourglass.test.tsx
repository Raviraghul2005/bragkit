import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { Hourglass } from "./Hourglass";
import { meta as exhibit } from "./meta";

describeExhibit(Hourglass, exhibit, import.meta.url, ["Loading"]);

describe("Hourglass", () => {
  it("is a status while it loops and a progress bar with progress", () => {
    expect(html(Hourglass)).toContain('role="status"');
    const out = html(Hourglass, { progress: 0.4 });
    expect(out).toContain('role="progressbar"');
    expect(out).toContain('aria-valuenow="40"');
    expect(out).toContain('data-mode="progress"');
  });
});
