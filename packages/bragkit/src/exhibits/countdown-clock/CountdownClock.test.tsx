import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { CountdownClock, timeLeft } from "./CountdownClock";
import { meta as exhibit } from "./meta";

describeExhibit(CountdownClock, exhibit, import.meta.url, ["Doors open in", "Days"]);

describe("timeLeft", () => {
  it("splits the time left into days, hours, minutes and seconds", () => {
    const now = Date.UTC(2027, 0, 1, 0, 0, 0);
    expect(timeLeft(now + ((2 * 24 + 3) * 3600 + 4 * 60 + 5) * 1000, now)).toEqual({ d: 2, h: 3, m: 4, s: 5, done: false });
  });

  it("stops at zero", () => {
    expect(timeLeft(0, 1000)).toEqual({ d: 0, h: 0, m: 0, s: 0, done: true });
  });
});

describe("CountdownClock", () => {
  it("shows dashes on the server, where the time is unknown", () => {
    const out = html(CountdownClock, { to: "2030-01-01T00:00:00Z" });
    expect(out.match(/>-</g)?.length).toBe(8);
    expect(html(CountdownClock, { seconds: false }).match(/>-</g)?.length).toBe(6);
  });
});
