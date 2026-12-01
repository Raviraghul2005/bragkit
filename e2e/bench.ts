import { expect, type Page } from "@playwright/test";

/** Opens a component on the test bench, with props on top of its example (or alone with bare). */
export async function bench(page: Page, slug: string, props: Record<string, unknown> = {}, opts: { theme?: "light" | "dark"; bare?: boolean; form?: boolean } = {}) {
  const q = new URLSearchParams({ p: JSON.stringify(props) });
  if (opts.theme) q.set("t", opts.theme);
  if (opts.bare) q.set("bare", "1");
  if (opts.form) q.set("form", "1");
  await page.goto(`/qa/e2e/${slug}?${q}`);
  await expect(page.locator(`.bk-${slug}`).first()).toBeVisible();
}

/** The callbacks the component has called so far, each as [name, ...args]. */
export async function events(page: Page): Promise<unknown[][]> {
  const items = await page.locator("[data-events] li").allTextContents();
  return items.map((t) => JSON.parse(t));
}

/** The last call of one callback, or undefined. */
export async function lastCall(page: Page, name: string): Promise<unknown[] | undefined> {
  const all = await events(page);
  return all.filter((e) => e[0] === name).pop()?.slice(1);
}

/** Submits the bench's plain form and returns its values as [name, value] pairs. */
export async function submitForm(page: Page): Promise<Array<[string, string]>> {
  await page.locator("[data-e2e-submit]").click();
  const out = await page.locator("[data-form]").textContent();
  return out ? JSON.parse(out) : [];
}
