// Screenshots of every component for the quality pass, in the installed Edge.
// Usage: start the site (node scripts/dev-alt.mjs), then:
//   node scripts/qa-shots.mjs <out-folder> [--base=http://localhost:3100] [--path=/clip/{slug}?s=1] [--dark] [--width=900] [slug ...]
// Writes <out-folder>/<slug>[-dark].png of the first .bk element on the page.
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "playwright-core";

const args = process.argv.slice(2);
const flag = (name, def) => {
  const a = args.find((x) => x.startsWith(`--${name}=`));
  return a ? a.slice(name.length + 3) : def;
};
const dark = args.includes("--dark");
const base = flag("base", "http://localhost:3100");
const path = flag("path", "/clip/{slug}?s=1");
const width = Number(flag("width", "900"));
const selector = flag("selector", ".clip-stage > .bk, main .bk");
const [out, ...rest] = args.filter((a) => !a.startsWith("--"));
mkdirSync(out, { recursive: true });

const browser = await chromium.launch({ channel: "msedge" });
const context = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 1, colorScheme: dark ? "dark" : "light" });
await context.addInitScript((t) => {
  try {
    localStorage.setItem("bk-theme", t);
  } catch {}
}, dark ? "dark" : "light");
const page = await context.newPage();
const errors = [];
page.on("console", (m) => {
  if (m.type() === "error" || m.type() === "warning") errors.push(`${page.url()} ${m.type()}: ${m.text().slice(0, 200)}`);
});

let slugs = rest;
if (!slugs.length) {
  const res = await fetch(`${base}/api/registry`).catch(() => null);
  if (res?.ok) slugs = (await res.json()).map((m) => m.slug);
}
if (!slugs.length) throw new Error("No slugs: pass them, or serve /api/registry");

for (const slug of slugs) {
  const url = base + path.replace("{slug}", slug);
  try {
    await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
    await page.waitForTimeout(1600);
    const el = page.locator(selector).first();
    await el.screenshot({ path: join(out, `${slug}${dark ? "-dark" : ""}.png`), animations: "disabled", timeout: 15000 });
    process.stdout.write(".");
  } catch (e) {
    console.log(`\n${slug}: ${String(e).slice(0, 160)}`);
  }
}
await browser.close();
console.log(`\n${slugs.length} done`);
if (errors.length) console.log(errors.slice(0, 40).join("\n"));
