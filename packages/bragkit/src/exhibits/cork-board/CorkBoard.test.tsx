import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { CorkBoard } from "./CorkBoard";
import { meta as exhibit } from "./meta";

describeExhibit(CorkBoard, exhibit, import.meta.url, ["What people say".replace("What people say", "Priya")]);

describe("CorkBoard", () => {
  it("is a named section of quotes with their authors", () => {
    const out = html(CorkBoard, { notes: [{ quote: "Nice.", name: "Ana", role: "Baker" }] });
    expect(out).toContain('aria-label="What people say"');
    expect(out).toContain("<blockquote");
    expect(out).toContain("<figcaption");
    expect(out).toContain("Baker");
  });
});

describe("CorkBoard: the testimonial's anatomy", () => {
  it("shows the quote, initials, name, role and company and a rating", () => {
    const out = html(CorkBoard, { notes: [{ quote: "Lovely.", name: "Sam Okafor", role: "Founder", company: "Crumb", rating: 4 }] });
    expect(out).toContain("SO");
    expect(out).toContain("Founder, Crumb");
    expect(out).toContain('aria-label="4 out of 5"');
    expect(out.match(/data-on="true"/g)).toHaveLength(4);
  });

  it("uses a photo when given one, and links the name to the source", () => {
    const out = html(CorkBoard, { notes: [{ quote: "Q", name: "Ana", avatar: "/ana.jpg", href: "https://example.com/review" }] });
    expect(out).toContain('src="/ana.jpg"');
    expect(out).toContain('alt=""');
    expect(out).toContain('href="https://example.com/review"');
    expect(html(CorkBoard, { notes: [{ quote: "Q", name: "A", avatar: "javascript:x", href: "javascript:y" }] })).not.toContain("javascript:");
  });

  it("shows one large quote in the single layout, and names as headings when asked", () => {
    const out = html(CorkBoard, { layout: "single", level: 3 });
    expect(out.match(/<blockquote/g)).toHaveLength(1);
    expect(out).toContain('<h3 class="bk-ck-name">');
  });

  it("is not a tab stop: there is nothing to do with a quote", () => {
    expect(html(CorkBoard)).not.toContain("tabindex");
  });
});
