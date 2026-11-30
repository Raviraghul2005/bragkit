import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { Mailbox } from "./Mailbox";
import { meta as exhibit } from "./meta";

describeExhibit(Mailbox, exhibit, import.meta.url, ["Get the newsletter", "Subscribe"]);

describe("Mailbox", () => {
  it("is a real form with a required, labelled email field", () => {
    const out = html(Mailbox, { name: "addr" });
    expect(out).toContain("<form");
    expect(out).toContain('type="email"');
    expect(out).toContain('name="addr"');
    expect(out).toMatch(/<label[^>]*for="[^"]+-email"/);
  });

  it("shows the flag up when already subscribed", () => {
    const out = html(Mailbox, { subscribed: true });
    expect(out).toContain("data-up");
    expect(out).not.toContain("<form");
  });
});
