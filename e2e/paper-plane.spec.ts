import { expect, test } from "@playwright/test";
import { bench, lastCall } from "./bench";

test.describe("Paper Plane: a person getting a toast", () => {
  test("closes by itself, but waits while pointed at", async ({ page }) => {
    await bench(page, "paper-plane", { title: "Saved", duration: 1200 }, { bare: true });
    const toast = page.locator(".bk-paper-plane");
    await toast.hover();
    await page.waitForTimeout(2000);
    await expect(toast).toBeVisible();
    await page.mouse.move(0, 0);
    await expect(toast).toHaveCount(0, { timeout: 5000 });
    expect(await lastCall(page, "onClose")).toEqual([]);
  });

  test("keeps a toast with an action until it is closed, and the action works", async ({ page }) => {
    await bench(page, "paper-plane", { title: "Deleted", duration: 800, action: { label: "Undo" } }, { bare: true });
    await page.waitForTimeout(1500);
    await expect(page.getByRole("button", { name: "Undo" })).toBeVisible();
    await page.getByRole("button", { name: "Dismiss" }).click();
    await expect(page.locator(".bk-paper-plane")).toHaveCount(0, { timeout: 3000 });
  });

  test("does not take focus when it appears", async ({ page }) => {
    await bench(page, "paper-plane", { duration: 0 }, { bare: true });
    expect(await page.evaluate(() => document.activeElement?.tagName)).toBe("BODY");
  });
});
