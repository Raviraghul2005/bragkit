import { expect, test } from "@playwright/test";
import { bench, lastCall } from "./bench";

test.describe("Menu Board: a visitor choosing a plan", () => {
  test("switches to yearly, sees the saving, and chooses Pro", async ({ page }) => {
    await bench(page, "menu-board", { plans: [{ name: "Hobby", price: 0 }, { name: "Pro", price: 12, highlighted: true }, { name: "Team", price: 40 }] });
    const pro = page.locator(".bk-mb-plan", { hasText: "Pro" });
    await expect(pro).toContainText("$12");
    await expect(page.getByText("Save 20%")).toBeVisible();
    await page.getByRole("radio", { name: /Yearly/ }).check();
    await expect(pro).toContainText("$9.60");
    await expect(pro).toContainText("Billed yearly as $115.20");
    await pro.getByRole("button", { name: "Get started" }).click();
    expect(await lastCall(page, "onSelect")).toEqual(["pro", "yearly", { name: "Pro", price: 12, highlighted: true }]);
    expect(await lastCall(page, "onBillingChange")).toEqual(["yearly"]);
  });

  test("works with the keyboard alone", async ({ page }) => {
    await bench(page, "menu-board", { plans: [{ name: "Hobby", price: 0 }, { name: "Pro", price: 12 }] });
    await page.getByRole("radio", { name: "Monthly" }).focus();
    await page.keyboard.press("ArrowRight");
    await expect(page.getByRole("radio", { name: /Yearly/ })).toBeChecked();
    await page.keyboard.press("Tab");
    await expect(page.getByRole("button", { name: "Get started" }).first()).toBeFocused();
    const ring = await page.evaluate(() => getComputedStyle(document.activeElement as Element).outlineStyle);
    expect(ring).not.toBe("none");
    await page.keyboard.press("Enter");
    expect(await lastCall(page, "onSelect")).toEqual(["hobby", "yearly", { name: "Hobby", price: 0 }]);
  });

  test("names the switch and announces the period for screen readers", async ({ page }) => {
    await bench(page, "menu-board");
    await expect(page.getByRole("radiogroup", { name: "Billing period" })).toBeVisible();
    await page.getByRole("radio", { name: /Yearly/ }).check();
    await expect(page.locator(".bk-menu-board [aria-live]")).toHaveText("Yearly. Save 20%");
  });

  test("copes with tough content", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 900 });
    await bench(page, "menu-board", {
      plans: [
        { name: "Unternehmenskundenbetreuungspaket", description: "Für Teams mit sehr langen Namen und noch längeren Anforderungen.", price: 1234567, features: ["Rechnungsstellungsverwaltungssystem"] },
        { name: "Zero", price: 0 },
        { name: "Neg", price: -5 },
      ],
      currency: "EUR",
      locale: "de-DE",
    });
    const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(over).toBeLessThanOrEqual(0);
    await expect(page.locator(".bk-menu-board")).toContainText("1.234.567");
  });

  test("reads right to left", async ({ page }) => {
    await bench(page, "menu-board", { plans: [{ name: "أساسي", price: 10, features: ["ميزة"] }], currency: "SAR", locale: "ar-SA" });
    await page.evaluate(() => document.documentElement.setAttribute("dir", "rtl"));
    const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(over).toBeLessThanOrEqual(0);
  });

  test("looks the same as before @visual", async ({ page }) => {
    for (const theme of ["light", "dark"] as const)
      for (const finish of ["subtle", "full"] as const) {
        await page.setViewportSize({ width: 1200, height: 900 });
        await bench(page, "menu-board", { finish }, { theme });
        await expect(page.locator(".bk-menu-board")).toHaveScreenshot(`menu-board-${theme}-${finish}.png`);
      }
  });
});
