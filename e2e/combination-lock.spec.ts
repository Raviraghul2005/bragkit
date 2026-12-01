import { expect, test } from "@playwright/test";
import { bench, lastCall, submitForm } from "./bench";

test.describe("Combination Lock: a person entering a one-time code", () => {
  test("types the code box by box and is let in", async ({ page }) => {
    await bench(page, "combination-lock", { code: "123456" });
    const input = page.getByLabel("Enter the code");
    await input.focus();
    await page.keyboard.type("1234");
    await expect(page.locator(".bk-cl-roller[data-current]")).toHaveCount(1);
    await page.keyboard.type("56");
    await expect(page.locator(".bk-combination-lock")).toHaveAttribute("data-status", "open");
    await expect(page.locator(".bk-combination-lock").getByRole("status")).toHaveText("Code accepted");
    expect(await lastCall(page, "onComplete")).toEqual(["123456"]);
  });

  test("pastes the whole code at once", async ({ page }) => {
    await bench(page, "combination-lock", { code: "123456" });
    const input = page.getByLabel("Enter the code");
    await input.focus();
    await page.evaluate(() => {
      const el = document.activeElement as HTMLInputElement;
      const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
      set.call(el, "12 34-56");
      el.dispatchEvent(new Event("input", { bubbles: true }));
    });
    await expect(input).toHaveValue("123456");
    await expect(page.locator(".bk-combination-lock")).toHaveAttribute("data-status", "open");
  });

  test("gets a wrong code, sees the error, goes back and fixes it", async ({ page }) => {
    await bench(page, "combination-lock", { code: "123456" });
    const input = page.getByLabel("Enter the code");
    await input.focus();
    await page.keyboard.type("123450");
    await expect(page.locator(".bk-combination-lock").getByRole("alert")).toHaveText("That code is not right. Try again.");
    await expect(input).toHaveAttribute("aria-invalid", "true");
    await page.keyboard.press("End");
    await page.keyboard.press("Backspace");
    await expect(input).toHaveValue("12345");
    await page.keyboard.type("6");
    await expect(page.locator(".bk-combination-lock")).toHaveAttribute("data-status", "open");
  });

  test("ignores letters in a digit code", async ({ page }) => {
    await bench(page, "combination-lock", {}, { bare: true });
    await page.getByLabel("Enter the code").focus();
    await page.keyboard.type("1a2b3");
    await expect(page.getByLabel("Enter the code")).toHaveValue("123");
  });

  test("asks for a new code, then waits before the next", async ({ page }) => {
    await bench(page, "combination-lock", { resendDelay: 5 }, { bare: true });
    await page.getByRole("button", { name: "Resend code" }).click();
    expect(await lastCall(page, "onResend")).toEqual([]);
    await expect(page.getByRole("button", { name: /Resend in \ds/ })).toBeDisabled();
  });

  test("sends its value in a plain form", async ({ page }) => {
    await bench(page, "combination-lock", { name: "otp" }, { bare: true, form: true });
    await page.getByLabel("Enter the code").fill("246810");
    expect(await submitForm(page)).toEqual([["otp", "246810"]]);
  });
});
