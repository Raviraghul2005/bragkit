import { createElement } from "react";
import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { FilingCabinet } from "./FilingCabinet";
import { meta as exhibit } from "./meta";

describeExhibit(FilingCabinet, exhibit, import.meta.url, ["Is there a free plan?", "Within 14 days", "Still have questions?"]);

describe("FilingCabinet: the FAQ's anatomy", () => {
  it("follows the accordion pattern", () => {
    const out = html(FilingCabinet);
    expect(out.match(/<h3/g)).toHaveLength(4);
    expect(out.match(/aria-expanded="true"/g)).toHaveLength(1);
    expect(out.match(/aria-expanded="false"/g)).toHaveLength(3);
    expect(out.match(/role="region"/g)).toHaveLength(4);
    expect(out.match(/hidden=""/g)).toHaveLength(3);
    expect(out).toContain("<svg");
  });

  it("starts closed when asked, at the heading level asked", () => {
    const out = html(FilingCabinet, { defaultOpen: -1, level: 2 });
    expect(out).not.toContain('aria-expanded="true"');
    expect(out).toContain("<h2");
  });

  it("opens several at load, or the ones it is given", () => {
    expect(html(FilingCabinet, { defaultOpen: [0, 2], single: false }).match(/aria-expanded="true"/g)).toHaveLength(2);
    expect(html(FilingCabinet, { open: [1, 3] }).match(/aria-expanded="true"/g)).toHaveLength(2);
    expect(html(FilingCabinet, { open: [] })).not.toContain('aria-expanded="true"');
  });

  it("takes links in answers and a footer", () => {
    const out = html(FilingCabinet, {
      items: [{ question: "Q", answer: createElement("a", { href: "/docs" }, "Read the docs") }],
      footer: createElement("span", null, "Still stuck? ", createElement("a", { href: "/help" }, "Ask us")),
    });
    expect(out).toContain('href="/docs"');
    expect(out).toContain('href="/help"');
  });

  it("copes with one question and with twenty", () => {
    expect(html(FilingCabinet, { items: [{ question: "Only", answer: "One" }] }).match(/<h3/g)).toHaveLength(1);
    const many = Array.from({ length: 20 }, (_, i) => ({ question: `Q${i}`, answer: `A${i}` }));
    expect(html(FilingCabinet, { items: many }).match(/<h3/g)).toHaveLength(20);
  });
});
