import { chromium } from "playwright-core";
const [, , url, out] = process.argv;
const b = await chromium.launch({ channel: "msedge" });
const p = await b.newPage({ viewport: { width: 1500, height: 900 } });
await p.goto(url, { waitUntil: "networkidle" }); await p.waitForTimeout(2500);
await p.screenshot({ path: out, fullPage: true, animations: "disabled" }); await b.close();
