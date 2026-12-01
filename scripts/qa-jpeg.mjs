// Converts the PNG screenshots in a folder to JPEG (quality 72), deleting the PNGs, so QA images stay small in git.
// Usage: node scripts/qa-jpeg.mjs <folder>
import { readdirSync, readFileSync, unlinkSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "playwright-core";
const dir = process.argv[2];
const b = await chromium.launch({ channel: "msedge" });
const p = await b.newPage();
for (const f of readdirSync(dir).filter((f) => f.endsWith(".png"))) {
  const data = readFileSync(join(dir, f)).toString("base64");
  await p.setContent(`<body style="margin:0"><img id="i" src="data:image/png;base64,${data}">`);
  const img = p.locator("#i");
  await img.evaluate((el) => el.decode());
  const { w, h } = await img.evaluate((el) => ({ w: el.naturalWidth, h: el.naturalHeight }));
  await p.setViewportSize({ width: w, height: Math.min(h, 16000) });
  await img.screenshot({ path: join(dir, f.replace(/\.png$/, ".jpg")), type: "jpeg", quality: 72 });
  unlinkSync(join(dir, f));
}
await b.close();
