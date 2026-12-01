import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { accepts, fileSize, MailSlot, typeWords } from "./MailSlot";
import { meta as exhibit } from "./meta";

describeExhibit(MailSlot, exhibit, import.meta.url, ["Drop files here, or", "choose files", "Images, PDF, up to 5 MB each", "floor-plan.pdf", "Uploaded", "64%"]);

describe("MailSlot: the upload's anatomy", () => {
  it("is a real file input that the words open, described by its limits", () => {
    const out = html(MailSlot, { name: "cv", accept: ".pdf", multiple: true, maxSize: 2_000_000 });
    expect(out).toContain('type="file"');
    expect(out).toContain('name="cv"');
    expect(out).toContain('accept=".pdf"');
    expect(out).toContain('multiple=""');
    expect(out).toMatch(/<label[^>]*for="[^"]+-file" class="bk-ms-choose"|<label for="[^"]+-file" class="bk-ms-choose"/);
    expect(out).toContain("PDF, up to 1.9 MB each");
    expect(out).toMatch(/aria-describedby="[^"]+-limits"/);
  });

  it("lists your uploads with size, progress, errors and remove buttons", () => {
    const out = html(MailSlot, { files: [{ name: "a.png", size: 2048, progress: 40 }, { name: "b.png", error: "Server said no" }, { name: "c.png", done: true }] });
    expect(out).toContain('role="progressbar"');
    expect(out).toContain('aria-valuenow="40"');
    expect(out).toContain("Server said no");
    expect(out).toContain("data-error");
    expect(out).toContain("Uploaded");
    expect(out.match(/aria-label="Remove /g)).toHaveLength(3);
  });

  it("uses your hint, or none", () => {
    expect(html(MailSlot, { hint: "PNG only" })).toContain("PNG only");
    expect(html(MailSlot)).not.toContain("bk-ms-limits");
  });

  it("writes sizes and types in plain words", () => {
    expect(fileSize(512)).toBe("512 B");
    expect(fileSize(245_000)).toBe("239 KB");
    expect(fileSize(3_200_000)).toBe("3.1 MB");
    expect(fileSize(5_242_880)).toBe("5 MB");
    expect(typeWords("image/*,.pdf,.PNG,application/pdf")).toBe("Images, PDF, PNG");
  });

  it("checks files against accept", () => {
    expect(accepts({ name: "a.PDF" }, ".pdf")).toBe(true);
    expect(accepts({ name: "a.jpg", type: "image/jpeg" }, "image/*")).toBe(true);
    expect(accepts({ name: "a.exe", type: "application/x-msdownload" }, "image/*,.pdf")).toBe(false);
    expect(accepts({ name: "anything" }, undefined)).toBe(true);
  });
});
