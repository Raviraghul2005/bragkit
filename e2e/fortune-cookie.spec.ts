import { expect, test } from "@playwright/test";
import { bench, lastCall } from "./bench";

test.describe("Fortune Cookie: a visitor answering the cookie banner", () => {
  test("Decline and Accept are the same size", async ({ page }) => {
    await bench(page, "fortune-cookie", { remember: false });
    const a = await page.getByRole("button", { name: "Accept" }).boundingBox();
    const d = await page.getByRole("button", { name: "Decline" }).boundingBox();
    expect(Math.round(a!.width)).toBe(Math.round(d!.width));
    expect(Math.round(a!.height)).toBe(Math.round(d!.height));
  });

  test("chooses by purpose in Settings", async ({ page }) => {
    await bench(page, "fortune-cookie", { remember: false });
    await page.getByRole("button", { name: "Settings" }).click();
    await expect(page.getByRole("switch", { name: /Necessary/ })).toBeDisabled();
    await page.getByRole("switch", { name: /Analytics/ }).check();
    await page.getByRole("button", { name: "Save choices" }).click();
    expect(await lastCall(page, "onChoice")).toEqual([false, { necessary: true, analytics: true, marketing: false }]);
    await expect(page.locator(".bk-fortune-cookie")).toHaveAttribute("data-cracked", "");
  });

  test("remembers the choice and shows nothing next time", async ({ page }) => {
    await bench(page, "fortune-cookie", { remember: "bk-test-consent", readFor: 200 });
    await page.getByRole("button", { name: "Decline" }).click();
    expect(await lastCall(page, "onChoice")).toEqual([false, { necessary: true, analytics: false, marketing: false }]);
    await expect(page.locator(".bk-fortune-cookie")).toHaveCount(0);
    expect(await page.evaluate(() => JSON.parse(localStorage.getItem("bk-test-consent") || "{}").accepted)).toBe(false);
    await page.reload();
    await page.waitForTimeout(500);
    await expect(page.locator(".bk-fortune-cookie")).toHaveCount(0);
  });
});
