// Records short launch clips of the signature moments with Playwright, in the installed Edge.
// Usage: start the site (npm run dev, or node scripts/dev-alt.mjs), then:
//   node scripts/record-clips.mjs [base-url] [slug ...]
// Writes launch-media/<slug>-<size>-<theme>.webm: 1080x1080 and 1280x720, light and dark.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { chromium } from "playwright-core";

const args = process.argv.slice(2);
const base = args[0]?.startsWith("http") ? args.shift() : "http://localhost:3100";
const only = new Set(args);
const out = new URL("../launch-media/", import.meta.url);
const tmp = new URL("../launch-media/.raw/", import.meta.url);
mkdirSync(tmp, { recursive: true });

const wait = (page, ms) => page.waitForTimeout(ms);
const click = async (page, selector, n = 0) => page.locator(selector).nth(n).click();

/** What to do on camera, per component. Each takes about 5 to 8 seconds. */
const clips = {
  "pull-chain": async (p) => {
    await wait(p, 900);
    await click(p, ".bk-pc-pull");
    await wait(p, 1900);
    const knob = p.locator(".bk-pc-pull").first();
    const box = await knob.boundingBox();
    if (box) {
      await p.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
      await p.mouse.down();
      await p.mouse.move(box.x + box.width / 2, box.y + box.height / 2 + 70, { steps: 12 });
      await wait(p, 250);
      await p.mouse.up();
    }
    await wait(p, 2200);
  },
  "take-a-number": async (p) => {
    await wait(p, 700);
    await p.locator(".bk-tn-input").type("sam@example.com", { delay: 55 });
    await wait(p, 300);
    await click(p, ".bk-tn-button");
    await wait(p, 3200);
  },
  "combination-lock": async (p) => {
    await wait(p, 700);
    await p.locator(".bk-cl-input").focus();
    await p.keyboard.type("123456", { delay: 380 });
    await wait(p, 2600);
  },
  "rubber-stamp": async (p) => {
    await wait(p, 800);
    await click(p, ".bk-rs-button");
    await wait(p, 2800);
    await click(p, ".bk-rs-button");
    await wait(p, 2200);
  },
  "vending-machine": async (p) => {
    await wait(p, 800);
    await click(p, ".bk-vm-slot", 2);
    await wait(p, 2200);
    await click(p, ".bk-vm-slot", 0);
    await wait(p, 2400);
  },
  "fortune-cookie": async (p) => {
    await wait(p, 1000);
    await p.locator(".bk-fc-cookie").hover();
    await wait(p, 700);
    await click(p, ".bk-fc-accept");
    await wait(p, 3200);
  },
  "launch-button": async (p) => {
    await wait(p, 900);
    await click(p, ".bk-lb-cover");
    await wait(p, 1200);
    await click(p, ".bk-lb-button");
    await wait(p, 2800);
  },
  "paper-plane": async (p) => {
    await wait(p, 2600);
    await click(p, ".bk-pp-close");
    await wait(p, 1800);
    await p.reload();
    await wait(p, 2400);
  },
  "marquee-sign": async (p) => {
    await wait(p, 6000);
  },
  "gear-shift": async (p) => {
    await wait(p, 700);
    await click(p, ".bk-gs-pos", 0);
    await wait(p, 1500);
    await click(p, ".bk-gs-pos", 1);
    await wait(p, 1500);
    await click(p, ".bk-gs-pos", 0);
    await wait(p, 1800);
  },
  "wax-seal": async (p) => {
    await wait(p, 800);
    await click(p, ".bk-ws-button");
    await wait(p, 1800);
    await click(p, ".bk-ws-button");
    await wait(p, 1200);
    await click(p, ".bk-ws-button");
    await wait(p, 1800);
  },
  "mail-slot": async (p) => {
    await wait(p, 800);
    await p.locator(".bk-ms-input").setInputFiles({ name: "quarterly-report.pdf", mimeType: "application/pdf", buffer: Buffer.alloc(245000) });
    await wait(p, 2600);
    await p.locator(".bk-ms-input").setInputFiles({ name: "holiday-photos.zip", mimeType: "application/zip", buffer: Buffer.alloc(3200000) });
    await wait(p, 2400);
  },
  "filing-cabinet": async (p) => {
    await wait(p, 700);
    await click(p, ".bk-fi-front", 1);
    await wait(p, 1600);
    await click(p, ".bk-fi-front", 2);
    await wait(p, 2200);
  },
  "star-stickers": async (p) => {
    await wait(p, 700);
    await click(p, ".bk-ss-slot", 1);
    await wait(p, 1200);
    await click(p, ".bk-ss-slot", 4);
    await wait(p, 2200);
  },
  "service-bell": async (p) => {
    await wait(p, 700);
    for (let i = 0; i < 3; i++) {
      await click(p, ".bk-sb-button");
      await wait(p, 1100);
    }
    await wait(p, 1400);
  },
  "flap-stats": async (p) => {
    await wait(p, 4500);
  },
  "tape-measure": async (p) => {
    await wait(p, 3500);
  },
  printout: async (p) => {
    await wait(p, 5500);
  },
  "card-fan": async (p) => {
    await wait(p, 600);
    for (let i = 0; i < 4; i++) {
      await p.locator(".bk-cf-card").nth(i).hover();
      await wait(p, 600);
    }
    await click(p, ".bk-cf-card", 2);
    await wait(p, 1800);
  },
};

const sizes = [
  { name: "square", width: 1080, height: 1080, scale: 2.2 },
  { name: "wide", width: 1280, height: 720, scale: 1.7 },
];
const themes = ["light", "dark"];

// Playwright's own ffmpeg (npx playwright-core install ffmpeg) trims the loading time off the start.
const ffDir = join(homedir(), "AppData", "Local", "ms-playwright");
const ffmpeg = existsSync(ffDir)
  ? readdirSync(ffDir)
      .filter((d) => d.startsWith("ffmpeg"))
      .map((d) => join(ffDir, d, readdirSync(join(ffDir, d)).find((f) => f.startsWith("ffmpeg")) ?? ""))
      .find((f) => existsSync(f))
  : undefined;
/** The length of a video in seconds, read from ffmpeg's report. */
const length = (file) => {
  let text = "";
  try {
    execFileSync(ffmpeg, ["-hide_banner", "-i", file], { stdio: "pipe" });
  } catch (e) {
    text = String(e.stderr);
  }
  const m = /Duration: (\d+):(\d+):([\d.]+)/.exec(text);
  return m ? Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]) : 0;
};
const trim = (from, to, seconds) =>
  execFileSync(ffmpeg, ["-hide_banner", "-loglevel", "error", "-y", "-ss", seconds.toFixed(2), "-i", from, "-c:v", "libvpx-vp9", "-b:v", "0", "-crf", "30", "-row-mt", "1", "-deadline", "good", "-cpu-used", "4", to]);

if (!ffmpeg) throw new Error("No ffmpeg: run npx playwright-core install ffmpeg");
const browser = await chromium.launch({ channel: "msedge" });
let made = 0;
for (const [slug, act] of Object.entries(clips)) {
  if (only.size && !only.has(slug)) continue;
  for (const size of sizes) {
    for (const theme of themes) {
      const context = await browser.newContext({
        viewport: { width: size.width, height: size.height },
        colorScheme: theme,
        recordVideo: { dir: tmp.pathname.replace(/^\/(\w:)/, "$1"), size: { width: size.width, height: size.height } },
      });
      const page = await context.newPage();
      const started = Date.now();
      let ready = started;
      let ended = 0;
      try {
        await page.goto(`${base}/clip/${slug}?s=${size.scale}`, { waitUntil: "networkidle" });
        // Wait until React has taken over the page, and hide the dev server's badge.
        await page.addStyleTag({ content: "nextjs-portal{display:none!important}" });
        await page.waitForTimeout(1500);
        ready = Date.now();
        await act(page);
        ended = Date.now();
      } catch (e) {
        console.error(`${slug} ${size.name} ${theme}: ${e.message.split("\n")[0]}`);
      }
      const video = page.video();
      await context.close();
      const file = await video?.path();
      if (file) {
        const dest = new URL(`${slug}-${size.name}-${theme}.webm`, out).pathname.replace(/^\/(\w:)/, "$1");
        // The video can start late (it begins at the first paint), so keep the act's length from the end.
        const act = ((ended || Date.now()) - ready) / 1000;
        trim(file, dest, Math.max(0, length(file) - act - 0.4));
        made++;
        console.log(`recorded ${slug}-${size.name}-${theme}.webm`);
      }
    }
  }
}
await browser.close();
for (const f of readdirSync(tmp)) rmSync(new URL(f, tmp));
rmSync(tmp, { recursive: true, force: true });
console.log(`${made} clips in launch-media/`);
