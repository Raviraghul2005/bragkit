import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { CurrentlyReading } from "./CurrentlyReading";
import { meta as exhibit } from "./meta";

describeExhibit(CurrentlyReading, exhibit, import.meta.url, ["Frankenstein", "Mary Shelley", "62%"]);

describe("CurrentlyReading", () => {
  it("hangs the ribbon as far down as you have read, and clamps the number", () => {
    expect(html(CurrentlyReading, { progress: 0.62 })).toContain("height:62%");
    expect(html(CurrentlyReading, { progress: 3 })).toContain('aria-valuenow="100"');
    expect(html(CurrentlyReading, { progress: Number.NaN })).toContain('aria-valuenow="0"');
  });

  it("takes a cover colour", () => {
    expect(html(CurrentlyReading, { color: "#7a2e2e" })).toContain("--bk-accent:#7a2e2e");
  });

  it("prints a cover image when given one, and cloth with the title when not", () => {
    const withArt = html(CurrentlyReading, { title: "Dune", cover: "/covers/dune.jpg" });
    expect(withArt).toContain('src="/covers/dune.jpg"');
    expect(withArt).toContain('alt=""');
    expect(withArt).not.toContain("bk-cr-cover-title");
    const cloth = html(CurrentlyReading, { title: "Dune" });
    expect(cloth).not.toContain("<img");
    expect(cloth).toContain("bk-cr-cover-title");
  });

  it("stands up to four of your books beside it, titled, and names them for screen readers", () => {
    const shelf = [{ title: "A" }, { title: "B", author: "Bee", color: "#123456" }, { title: "C" }, { title: "D" }, { title: "E" }];
    const out = html(CurrentlyReading, { title: "Dune", shelf });
    expect(out.match(/bk-cr-prop-title/g)).toHaveLength(4);
    expect(out).not.toContain(">E<");
    expect(out).toContain("--bk-cr-prop:#123456");
    expect(out).toContain("Also on the shelf: A, B by Bee, C, D.");
    // Without a shelf, the neighbours are plain books with no invented titles.
    expect(html(CurrentlyReading, { title: "Dune" })).not.toContain("bk-cr-prop-title");
  });

  it("makes the book a link when it has an href", () => {
    const out = html(CurrentlyReading, { title: "Dune", href: "https://example.com/dune" });
    expect(out).toContain('href="https://example.com/dune"');
    expect(html(CurrentlyReading, { title: "Dune" })).not.toContain("<a ");
  });
});
