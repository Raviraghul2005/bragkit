import { expect, test } from "@playwright/test";
import { bench, events, lastCall } from "./bench";

test.describe("Telegraph: a person asking an AI a question", () => {
  test("types, makes a new line with Shift+Enter, sends with Enter", async ({ page }) => {
    await bench(page, "telegraph", {}, { bare: true });
    const box = page.getByRole("textbox", { name: "Message" });
    await expect(page.getByRole("button", { name: "Send" })).toBeDisabled();
    await box.click();
    const before = (await box.boundingBox())!.height;
    await page.keyboard.type("Plan a week of dinners");
    await page.keyboard.press("Shift+Enter");
    await page.keyboard.type("for two people");
    expect((await box.boundingBox())!.height).toBeGreaterThan(before);
    await page.keyboard.press("Enter");
    expect(await lastCall(page, "onSend")).toEqual(["Plan a week of dinners\nfor two people"]);
    await expect(box).toHaveValue("");
    await expect(page.locator(".bk-tg-code")).toBeVisible();
  });

  test("waits while busy and stops with the button", async ({ page }) => {
    await bench(page, "telegraph", { busy: true, defaultValue: "Next question" }, { bare: true });
    await page.getByRole("textbox", { name: "Message" }).press("Enter");
    expect((await events(page)).filter((e) => e[0] === "onSend")).toEqual([]);
    await page.getByRole("button", { name: "Stop" }).click();
    expect(await lastCall(page, "onStop")).toEqual([]);
  });

  test("attaches a file", async ({ page }) => {
    await bench(page, "telegraph", {}, { bare: true });
    await page.getByRole("button", { name: "Attach a file" }).click();
    expect(await lastCall(page, "onAttach")).toEqual([]);
  });
});
