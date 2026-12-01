// One screenshot of a page or of one element, optionally after clicks.
// Usage: node scripts/qa-page-shot.mjs <url> <out.png> [--sel=.css] [--click=.css@n ...] [--w=1500] [--wait=2500]
import { chromium } from "playwright-core";
const args = process.argv.slice(2);
const [url, out] = args.filter((a) => !a.startsWith("--"));
const get = (n) => args.filter((a) => a.startsWith(`--${n}=`)).map((a) => a.slice(n.length + 3));
const b = await chromium.launch({ channel: "msedge" });
const p = await b.newPage({ viewport: { width: Number(get("w")[0] || 1500), height: 900 } });
await p.goto(url, { waitUntil: "networkidle" });
await p.waitForTimeout(Number(get("wait")[0] || 2500));
for (const c of get("click")) {
  const [sel, n] = c.split("@");
  await p.locator(sel).nth(Number(n || 0)).click();
  await p.waitForTimeout(1200);
}
const sel = get("sel")[0];
if (sel) await p.locator(sel).first().screenshot({ path: out });
else await p.screenshot({ path: out, fullPage: true, animations: "disabled" });
await b.close();
