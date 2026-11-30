import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { TakeANumber } from "./TakeANumber";
import { meta as exhibit } from "./meta";

describeExhibit(TakeANumber, exhibit, import.meta.url, ["Take a number", "Join the waitlist"]);

describe("TakeANumber", () => {
  it("is a real form with a required, labelled email field", () => {
    const out = html(TakeANumber);
    expect(out).toContain("<form");
    expect(out).toContain('type="email"');
    expect(out).toContain('name="email"');
    expect(out).toContain('required=""');
    expect(out).toMatch(/<label[^>]*for="[^"]+-email"/);
    expect(out).toContain('type="submit"');
  });

  it("shows a ticket already taken", () => {
    const out = html(TakeANumber, { ticket: 1284 });
    expect(out).toContain("1,284");
    expect(out).toContain("You&#x27;re number 1,284 in line.");
    expect(out).not.toContain("<form");
  });
});
