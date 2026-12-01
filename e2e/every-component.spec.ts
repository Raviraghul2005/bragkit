import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { registry } from "../packages/bragkit/src/registry";
import { bench } from "./bench";

// Checks every component shares: it loads with no console errors or warnings, has no serious
// accessibility problems (axe), fits a 320px phone without scrolling sideways, and keeps its
// finished state with reduced motion.

for (const meta of registry) {
  test.describe(meta.name, () => {
    test("loads without console errors or warnings", async ({ page }) => {
      const problems: string[] = [];
      page.on("console", (m) => {
        if (m.type() === "error" || m.type() === "warning") problems.push(m.text());
      });
      page.on("pageerror", (e) => problems.push(String(e)));
      await bench(page, meta.slug);
      await page.waitForTimeout(500);
      // Next's dev overlay and fast refresh talk in the console; those are not ours.
      expect(problems.filter((p) => !/Fast Refresh|webpack|HMR|Download the React DevTools|\[Vercel/.test(p))).toEqual([]);
    });

    test("has no serious accessibility problems @chromium-only", async ({ page }) => {
      for (const theme of ["light", "dark"] as const) {
        await bench(page, meta.slug, {}, { theme });
        const result = await new AxeBuilder({ page }).include(`.bk-${meta.slug}`).analyze();
        const serious = result.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
        expect(serious.map((v) => `${theme}: ${v.id}: ${v.nodes.length} × ${v.nodes[0]?.target.join(" ")}`)).toEqual([]);
      }
    });

    for (const width of [320, 390, 768, 1280, 1920]) {
      test(`fits ${width}px wide @chromium-only`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await bench(page, meta.slug);
        const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(over).toBeLessThanOrEqual(0);
      });
    }

    test("shows its finished state with reduced motion @chromium-only", async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await bench(page, meta.slug);
      const root = page.locator(`.bk-${meta.slug}`).first();
      await expect(root).toBeVisible();
      const box = await root.boundingBox();
      expect((box?.width ?? 0) * (box?.height ?? 0)).toBeGreaterThan(400);
    });
  });
}
