// Contrast check of every component in the 12 test colours, light and dark, on /qa/colours.
// For each visible piece of text it finds the colour behind it (the first solid background, or the
// middle stop of a gradient, walking up) and reports text under 4.5:1 (3:1 for large text).
// Usage: node scripts/qa-contrast.mjs [out.json] [--base=http://localhost:3100] [--finish=subtle] [--only=slug,slug]
import { writeFileSync } from "node:fs";
import { chromium } from "playwright-core";

const args = process.argv.slice(2);
const flag = (n, d) => (args.find((a) => a.startsWith(`--${n}=`)) || `--${n}=${d}`).slice(n.length + 3);
const out = args.find((a) => !a.startsWith("--")) || "qa/contrast.json";
const base = flag("base", "http://localhost:3100");
const finish = flag("finish", "subtle");
const only = flag("only", "");
const colours = ["", "E11D48", "F97316", "FACC15", "84CC16", "10B981", "06B6D4", "2563EB", "7C3AED", "EC4899", "78350F", "111827", "F5F5F4"];

const browser = await chromium.launch({ channel: "msedge" });
const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
const result = {};
for (const t of ["light", "dark"])
  for (const c of colours) {
    await page.goto(`${base}/qa/colours?${c ? `c=${c}&` : ""}t=${t}&f=${finish}${only ? `&only=${only}` : ""}`, { waitUntil: "networkidle", timeout: 120000 });
    await page.waitForTimeout(2500);
    const found = await page.evaluate(() => {
      const cv = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
      const rgba = (css) => {
        cv.clearRect(0, 0, 1, 1);
        cv.fillStyle = "#000";
        cv.fillStyle = css;
        cv.fillRect(0, 0, 1, 1);
        const d = cv.getImageData(0, 0, 1, 1).data;
        return [d[0], d[1], d[2], d[3] / 255];
      };
      const lum = ([r, g, b]) => {
        const f = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
        return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
      };
      const mix = (top, under) => [0, 1, 2].map((i) => top[i] * top[3] + under[i] * (1 - top[3]));
      const stops = (img) => (img.match(/(rgba?|oklch|oklab|color|hsla?)\([^()]*(\([^()]*\)[^()]*)*\)|#[0-9a-f]{3,8}\b/gi) || []);
      // The colour behind an element: solid backgrounds and gradients up the tree, laid over the page.
      const behind = (el) => {
        const layers = [];
        for (let n = el; n && n !== document.documentElement; n = n.parentElement) {
          const s = getComputedStyle(n);
          const img = s.backgroundImage;
          if (img && img !== "none" && !img.startsWith("url")) {
            const st = stops(img);
            if (st.length) {
              // A striped (repeating) background is mostly its first colour; a gradient, its middle.
              // Layered gradients (folds, grooves over a paper colour): sample the solid stops only.
              const solid = st.filter((c) => rgba(c)[3] > 0.95);
              const pool = solid.length ? solid : st;
              const mid = rgba(pool[/^repeating/.test(img.trim()) ? 0 : Math.floor(pool.length / 2)]);
              if (mid[3] > 0.05) layers.push(mid);
              if (mid[3] > 0.95) break;
            }
          }
          const bg = rgba(s.backgroundColor);
          if (bg[3] > 0.05) layers.push(bg);
          if (bg[3] > 0.95) break;
        }
        let col = rgba(getComputedStyle(document.querySelector(".qa-colours")).backgroundColor);
        for (const l of layers.reverse()) col = mix(l, col).concat(1);
        return col;
      };
      const out = {};
      for (const cell of document.querySelectorAll(".qa-cell")) {
        const slug = cell.dataset.slug;
        const fails = [];
        const walker = document.createTreeWalker(cell.querySelector(".bk") || cell, NodeFilter.SHOW_TEXT);
        const seen = new Set();
        for (let tn = walker.nextNode(); tn; tn = walker.nextNode()) {
          const el = tn.parentElement;
          if (!el || seen.has(el) || !tn.textContent.trim()) continue;
          seen.add(el);
          if (el.closest(".bk-sr,[aria-hidden='true'] .bk-sr")) continue;
          const s = getComputedStyle(el);
          const r = el.getBoundingClientRect();
          if (r.width < 2 || r.height < 2 || s.visibility === "hidden" || Number(s.opacity) < 0.1) continue;
          let hidden = false;
          for (let n = el; n && n !== cell; n = n.parentElement) {
            const ns = getComputedStyle(n);
            if (Number(ns.opacity) < 0.2 || ns.visibility === "hidden" || ns.display === "none") hidden = true;
          }
          if (hidden || s.color === "rgba(0, 0, 0, 0)" || s.webkitTextFillColor === "rgba(0, 0, 0, 0)") continue;
          const fg = rgba(s.color);
          const bg = behind(el);
          const fgm = mix(fg, bg);
          const L1 = lum(fgm), L2 = lum(bg);
          const ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
          const px = parseFloat(s.fontSize);
          const large = px >= 24 || (px >= 18.66 && Number(s.fontWeight) >= 700);
          const need = large ? 3 : 4.5;
          if (ratio < need) fails.push({ text: tn.textContent.trim().slice(0, 30), ratio: Math.round(ratio * 100) / 100, need, cls: String(el.className).slice(0, 40) });
        }
        out[slug] = fails;
      }
      return out;
    });
    for (const [slug, fails] of Object.entries(found)) {
      result[slug] ??= {};
      result[slug][`${t}-${c || "default"}`] = fails;
    }
    process.stdout.write(".");
  }
await browser.close();
writeFileSync(out, JSON.stringify(result, null, 1));
// Summary: for each component, the cases (theme + colour) with at least one failure.
const rows = Object.entries(result).map(([slug, cases]) => {
  const bad = Object.entries(cases).filter(([, f]) => f.length);
  return [slug, bad.length, bad.map(([k]) => k).join(" ")];
});
rows.sort((a, b) => b[1] - a[1]);
console.log(`\n${rows.filter((r) => r[1]).length} of ${rows.length} components have contrast failures`);
for (const r of rows.filter((r) => r[1])) console.log(`${r[0]}: ${r[1]}/26 ${r[2].slice(0, 160)}`);
