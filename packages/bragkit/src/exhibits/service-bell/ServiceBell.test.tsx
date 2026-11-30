import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { ServiceBell } from "./ServiceBell";
import { meta as exhibit } from "./meta";

describeExhibit(ServiceBell, exhibit, import.meta.url, []);

describe("ServiceBell", () => {
  it("is one button named with the count", () => {
    const out = html(ServiceBell, { count: 4 });
    expect(out.match(/<button/g)).toHaveLength(1);
    expect(out).toContain('aria-label="Notifications, 4 new"');
  });

  it("caps big counts and hides the tag at zero", () => {
    expect(html(ServiceBell, { count: 250 })).toContain("99+");
    const none = html(ServiceBell, { count: 0 });
    expect(none).toContain('aria-label="Notifications"');
    expect(none).not.toContain("bk-sb-tag");
  });
});
