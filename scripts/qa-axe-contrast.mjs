// A second opinion on contrast from axe-core, for components in some test colours.
// Usage: node scripts/qa-axe-contrast.mjs slug,slug [colours=,E11D48,FACC15,F5F5F4,111827]
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright-core";
const [slugs, cols = ",E11D48,FACC15,F5F5F4,111827,2563EB"] = process.argv.slice(2);
const b = await chromium.launch({ channel: "msedge" });
const p = await (await b.newContext({ viewport: { width: 1600, height: 1000 } })).newPage();
const out = {};
for (const t of ["light", "dark"])
  for (const c of cols.split(",")) {
    await p.goto(`http://localhost:3100/qa/colours?${c ? `c=${c}&` : ""}t=${t}&only=${slugs}`, { waitUntil: "networkidle" });
    await p.waitForTimeout(2000);
    const r = await new AxeBuilder({ page: p }).include(".qa-cell > div").withRules(["color-contrast"]).analyze();
    for (const v of r.violations)
      for (const n of v.nodes) {
        const slug = await p.locator(n.target[0]).first().evaluate((el) => el.closest(".qa-cell")?.dataset.slug).catch(() => "?");
        (out[slug] ??= new Set()).add(`${t}-${c || "default"}: ${n.target.join(" ").slice(-60)} ${n.any[0]?.message?.slice(0, 110)}`);
      }
  }
await b.close();
for (const [k, v] of Object.entries(out)) console.log(`${k}: ${v.size} cases\n  ${[...v].slice(0, 3).join("\n  ")}`);
if (!Object.keys(out).length) console.log("axe: no contrast problems");
