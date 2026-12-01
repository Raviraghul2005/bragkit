import { expect, test } from "@playwright/test";
import { bench, lastCall, submitForm } from "./bench";

const png = (name: string, bytes = 2000) => ({ name, mimeType: "image/png", buffer: Buffer.alloc(bytes, 1) });

test.describe("Mail Slot: a person attaching files", () => {
  test("sees the limits, chooses two files, removes one", async ({ page }) => {
    await bench(page, "mail-slot", { accept: "image/*", maxSize: 1048576, multiple: true }, { bare: true });
    await expect(page.locator(".bk-ms-limits")).toHaveText("Images, up to 1 MB each");
    await page.locator('input[type="file"]').setInputFiles([png("a.png"), png("b.png")]);
    await expect(page.locator(".bk-ms-file")).toHaveCount(2);
    expect(await lastCall(page, "onFiles")).toEqual([[{ file: "a.png", size: 2000 }, { file: "b.png", size: 2000 }]]);
    await page.getByRole("button", { name: "Remove a.png" }).click();
    await expect(page.locator(".bk-ms-file")).toHaveCount(1);
    expect(await lastCall(page, "onChange")).toEqual([[{ file: "b.png", size: 2000 }]]);
  });

  test("is told why a file was turned away", async ({ page }) => {
    await bench(page, "mail-slot", { accept: "image/*", maxSize: 1000, multiple: true }, { bare: true });
    await page.locator('input[type="file"]').setInputFiles([png("big.png", 5000), { name: "notes.txt", mimeType: "text/plain", buffer: Buffer.from("hi") }]);
    await expect(page.locator(".bk-ms-file[data-error]")).toHaveCount(2);
    await expect(page.locator(".bk-mail-slot")).toContainText("Too large: the limit is 1000 B");
    await expect(page.locator(".bk-mail-slot")).toContainText("This type of file is not accepted");
  });

  test("drops a file on the area", async ({ page }) => {
    await bench(page, "mail-slot", {}, { bare: true });
    const dt = await page.evaluateHandle(() => {
      const d = new DataTransfer();
      d.items.add(new File(["x"], "dropped.pdf", { type: "application/pdf" }));
      return d;
    });
    await page.locator(".bk-ms-zone").dispatchEvent("drop", { dataTransfer: dt });
    await expect(page.locator(".bk-ms-file")).toContainText("dropped.pdf");
    await expect(page.locator(".bk-ms-letter")).toHaveCount(1);
  });

  test("sends exactly the listed files in a plain form", async ({ page }) => {
    await bench(page, "mail-slot", { name: "photos", multiple: true }, { bare: true, form: true });
    await page.locator('input[type="file"]').setInputFiles([png("one.png"), png("two.png")]);
    await page.getByRole("button", { name: "Remove one.png" }).click();
    expect(await submitForm(page)).toEqual([["photos", "two.png"]]);
  });
});
