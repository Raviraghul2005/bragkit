import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { MissingPoster } from "./MissingPoster";
import { meta as exhibit } from "./meta";

describeExhibit(MissingPoster, exhibit, import.meta.url, ["Page not found", "/blog/2019/old-post", "Search"]);

describe("MissingPoster", () => {
  it("makes every strip a link and hides the repeats", () => {
    const out = html(MissingPoster, { links: [{ label: "Home", href: "/" }, { label: "Help", href: "/help" }], strips: 5 });
    expect(out.match(/class="bk-mp-strip"/g)).toHaveLength(5);
    expect(out.match(/tabindex="-1"/g)).toHaveLength(3);
    expect(out).toContain('href="/help"');
  });

  it("uses the heading level it is given", () => {
    expect(html(MissingPoster, {})).toContain("<h1");
    expect(html(MissingPoster, { level: 2 })).toContain("<h2");
  });
});
