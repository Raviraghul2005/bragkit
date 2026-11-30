import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { fileSize, MailSlot } from "./MailSlot";
import { meta as exhibit } from "./meta";

describeExhibit(MailSlot, exhibit, import.meta.url, ["Letters", "choose one"]);

describe("MailSlot", () => {
  it("is a real file input that the door and the words both open", () => {
    const out = html(MailSlot, { name: "cv", accept: ".pdf", multiple: true });
    expect(out).toContain('type="file"');
    expect(out).toContain('name="cv"');
    expect(out).toContain('accept=".pdf"');
    expect(out).toContain('multiple=""');
    expect(out.match(/<label[^>]*for="[^"]+-file"/g)).toHaveLength(2);
  });

  it("writes sizes in plain units", () => {
    expect(fileSize(512)).toBe("512 B");
    expect(fileSize(245_000)).toBe("239 KB");
    expect(fileSize(3_200_000)).toBe("3.1 MB");
  });
});
