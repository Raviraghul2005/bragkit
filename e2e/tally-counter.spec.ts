import { expect, test } from "@playwright/test";
import { bench, lastCall, submitForm } from "./bench";

test.describe("Tally Counter: a person choosing how many", () => {
  test("presses plus and minus, and stops at the ends", async ({ page }) => {
    await bench(page, "tally-counter", { label: "Guests", defaultValue: 2, min: 1, max: 3 }, { bare: true });
    const input = page.getByRole("spinbutton", { name: "Guests" });
    await page.getByRole("button", { name: "One more" }).click();
    await expect(input).toHaveValue("3");
    await expect(page.getByRole("button", { name: "One more" })).toBeDisabled();
    await page.getByRole("button", { name: "One less" }).click();
    await page.getByRole("button", { name: "One less" }).click();
    await expect(input).toHaveValue("1");
    await expect(page.getByRole("button", { name: "One less" })).toBeDisabled();
    expect(await lastCall(page, "onChange")).toEqual([1]);
  });

  test("types a number and uses the arrow keys", async ({ page }) => {
    await bench(page, "tally-counter", { max: 50 }, { bare: true });
    const input = page.getByRole("spinbutton", { name: "Quantity" });
    await input.click();
    await page.keyboard.type("12");
    await page.keyboard.press("ArrowUp");
    await expect(input).toHaveValue("13");
    await page.keyboard.press("PageDown");
    await expect(input).toHaveValue("3");
    await page.keyboard.press("End");
    await expect(input).toHaveValue("50");
    await page.keyboard.type("999");
    await page.keyboard.press("Tab");
    await expect(input).toHaveValue("50");
  });

  test("sends its value in a plain form", async ({ page }) => {
    await bench(page, "tally-counter", { name: "qty", defaultValue: 4 }, { bare: true, form: true });
    await page.getByRole("button", { name: "One more" }).click();
    expect(await submitForm(page)).toEqual([["qty", "5"]]);
  });
});
