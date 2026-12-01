import { chromium } from "playwright-core";
const b = await chromium.launch({ channel: "msedge" });
const p = await b.newPage();
const out = [];
p.on("console", (m) => { if (["error", "warning"].includes(m.type())) out.push(m.type() + ": " + m.text().slice(0, 400)); });
p.on("pageerror", (e) => out.push("pageerror: " + String(e).slice(0, 400)));
await p.goto(process.argv[2], { waitUntil: "networkidle" }); await p.waitForTimeout(3000);
console.log(out.join("\n---\n") || "clean");
await b.close();
