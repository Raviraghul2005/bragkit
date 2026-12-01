import { chromium } from "playwright-core";
const b = await chromium.launch({ channel: "msedge" });
const p = await b.newPage({ viewport: { width: 320, height: 800 } });
for (const s of process.argv.slice(2)) {
  await p.goto(`http://localhost:3100/qa/e2e/${s}`, { waitUntil: "networkidle" }); await p.waitForTimeout(800);
  console.log(s, await p.evaluate(() => [...document.querySelectorAll("body *")].map((e) => [String(e.className.baseVal ?? e.className).slice(0, 30), Math.round(e.getBoundingClientRect().right)]).filter((x) => x[1] > 320).slice(0, 6)));
}
await b.close();
