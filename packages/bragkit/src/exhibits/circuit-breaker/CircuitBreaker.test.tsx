import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { CircuitBreaker } from "./CircuitBreaker";
import { meta as exhibit } from "./meta";

describeExhibit(CircuitBreaker, exhibit, import.meta.url, ["Something went wrong", "We couldn&#x27;t load your orders.".replace("&#x27;", "'")]);

describe("CircuitBreaker", () => {
  it("is a button that says it retries", () => {
    const out = html(CircuitBreaker);
    expect(out).toContain('aria-label="Tripped. Flip it back to try again"');
    expect(out).toContain('aria-pressed="false"');
    expect(out).toContain("Tripped");
  });

  it("says back on when it works", () => {
    const out = html(CircuitBreaker, { status: "on" });
    expect(out).toContain("Back on");
    expect(out).toContain('aria-pressed="true"');
  });
});
