import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { Rolodex } from "./Rolodex";
import { meta as exhibit } from "./meta";

describeExhibit(Rolodex, exhibit, import.meta.url, ["City", "Copenhagen", "Denmark"]);

describe("Rolodex", () => {
  it("is a labelled listbox that says which card is chosen", () => {
    const out = html(Rolodex, { defaultValue: "ber" });
    expect(out).toContain('role="listbox"');
    expect(out).toMatch(/aria-labelledby="[^"]+-label"/);
    expect(out.match(/role="option"/g)).toHaveLength(8);
    expect(out.match(/aria-selected="true"/g)).toHaveLength(1);
    expect(out).toMatch(/aria-selected="true">Berlin/);
  });

  it("sends the value in a form when named", () => {
    expect(html(Rolodex, { name: "city", defaultValue: "par" })).toContain('<input type="hidden" name="city" value="par"/>');
  });
});
