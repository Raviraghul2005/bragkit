import { expect, test } from "@playwright/test";
import { bench, lastCall } from "./bench";

test.describe("Mailbox: a visitor signing up for the newsletter", () => {
  test("types an email, subscribes, sees the flag go up", async ({ page }) => {
    await bench(page, "mailbox", { privacyHref: "/privacy" }, { bare: true });
    await expect(page.getByRole("link", { name: "Privacy policy" })).toBeVisible();
    await page.getByRole("textbox", { name: "Email" }).fill("sam@example.com");
    await page.getByRole("button", { name: "Subscribe" }).click();
    expect(await lastCall(page, "onSubscribe")).toEqual(["sam@example.com"]);
    await expect(page.getByRole("status")).toHaveText("You're on the list. The flag is up.");
    await expect(page.locator(".bk-mailbox")).toHaveAttribute("data-up", "true");
  });

  test("is stopped by a wrong address before anything is sent", async ({ page }) => {
    await bench(page, "mailbox", {}, { bare: true });
    await page.getByRole("textbox", { name: "Email" }).fill("not-an-email");
    await page.getByRole("button", { name: "Subscribe" }).click();
    expect(await lastCall(page, "onSubscribe")).toBeUndefined();
    expect(await page.getByRole("textbox", { name: "Email" }).evaluate((el: HTMLInputElement) => el.validity.valid)).toBe(false);
  });
});
