// Contact sheets: many screenshots on one image, labelled, for a quick look.
// Usage: node scripts/qa-contact.mjs <folder> <out-prefix> [per-sheet=12] [cols=4] [--suffix=-dark]
import { readdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright-core";

const args = process.argv.slice(2);
const suffix = (args.find((a) => a.startsWith("--suffix=")) || "--suffix=").slice(9);
const [folder, prefix, per = "12", cols = "4"] = args.filter((a) => !a.startsWith("--"));
const files = readdirSync(folder)
  .filter((f) => f.endsWith(".png") && (suffix ? f.endsWith(`${suffix}.png`) : !f.includes("-dark")))
  .sort();
const browser = await chromium.launch({ channel: "msedge" });
const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
for (let i = 0; i < files.length; i += Number(per)) {
  const chunk = files.slice(i, i + Number(per));
  const html = `<!doctype html><body style="margin:0;padding:12px;font:14px system-ui;background:${suffix === "-dark" ? "#09090b;color:#fff" : "#fff"}"><div style="display:grid;grid-template-columns:repeat(${cols},1fr);gap:12px">${chunk
    .map(
      (f) =>
        `<figure style="margin:0;border:1px solid #8884;padding:6px;display:flex;flex-direction:column;align-items:center"><figcaption style="font-weight:600;margin-bottom:4px">${f.replace(".png", "")}</figcaption><img src="${pathToFileURL(resolve(folder, f))}" style="max-width:100%;max-height:420px;object-fit:contain"></figure>`,
    )
    .join("")}</div></body>`;
  const file = resolve(`${prefix}-tmp.html`);
  writeFileSync(file, html);
  await page.goto(pathToFileURL(file).href);
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${prefix}-${String(i / Number(per) + 1).padStart(2, "0")}.png`, fullPage: true });
}
await browser.close();
console.log(`${Math.ceil(files.length / Number(per))} sheets`);
