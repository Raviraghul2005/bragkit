// Screenshots of the colour test page (/qa/colours): one full-page image per colour, theme and finish.
// Usage: node scripts/qa-colours.mjs <out-folder> [--base=http://localhost:3100] [--finish=subtle|full|both] [--only=slug,slug]
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "playwright-core";

const args = process.argv.slice(2);
const flag = (n, d) => (args.find((a) => a.startsWith(`--${n}=`)) || `--${n}=${d}`).slice(n.length + 3);
const out = args.find((a) => !a.startsWith("--"));
const base = flag("base", "http://localhost:3100");
const finishes = flag("finish", "subtle") === "both" ? ["subtle", "full"] : [flag("finish", "subtle")];
const only = flag("only", "");
const colours = ["E11D48-red", "F97316-orange", "FACC15-yellow", "84CC16-lime", "10B981-green", "06B6D4-cyan", "2563EB-blue", "7C3AED-violet", "EC4899-pink", "78350F-brown", "111827-near-black", "F5F5F4-near-white"];
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: "msedge" });
const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
for (const f of finishes)
  for (const t of ["light", "dark"])
    for (const c of colours) {
      const [hex, name] = [c.slice(0, 6), c.slice(7)];
      await page.goto(`${base}/qa/colours?c=${hex}&t=${t}&f=${f}${only ? `&only=${only}` : ""}`, { waitUntil: "networkidle", timeout: 120000 });
      await page.waitForTimeout(2500);
      await page.screenshot({ path: join(out, `${f}-${t}-${name}.png`), fullPage: true, animations: "disabled" });
      process.stdout.write(".");
    }
await browser.close();
console.log(" done");
