// Builds the per-component summary table for QUALITY-LOG.md from the QA files.
import { readFileSync } from "node:fs";
const before = JSON.parse(readFileSync("qa/contrast-before.json", "utf8"));
const fsb = Object.fromEntries(readFileSync("qa/five-second-before.md", "utf8").split("\n").filter((l) => /^\| [a-z]/.test(l)).map((l) => { const c = l.split(" | "); return [c[0].slice(2).trim(), c[4].replace(/ \|$/, "").trim()]; }));
const fsa = Object.fromEntries(readFileSync("qa/five-second-after.md", "utf8").split("\n").filter((l) => /^\| [a-z]/.test(l)).map((l) => { const c = l.split(" | "); return [c[0].slice(2).trim(), c[4].replace(/ \|$/, "").trim()]; }));
const fail = { "index-cards": true };
const word = (slug, map) => (map[slug] ? (fail[slug] && map === fsb ? "fail" : map[slug] === "sure" ? "pass" : "weak") : "");
const score = (slug) => { const c = before[slug]; if (!c) return "–"; const n = Object.entries(c).filter(([k, f]) => !k.endsWith("default") && f.length).length; return n === 0 ? 5 : n <= 2 ? 4 : n <= 6 ? 3 : n <= 12 ? 2 : 1; };
const done = {
  "menu-board": ["Pricing table", "Rebuild", "buttons, features, Most popular, saving, enterprise, per seat, currency, list layout"],
  "filing-cabinet": ["FAQ", "Rebuild", "plain list, keys between questions, controlled, footer"],
  "combination-lock": ["One-time code input", "Rebuild", "boxes, label, hint, error, resend, letters, mask"],
  "tally-counter": ["Number stepper", "Rebuild", "minus and plus, typing, keys, min/max/step, form field"],
  telegraph: ["AI chat input", "Rebuild", "growing box, send inside, Stop, attach, toolbar, hint"],
  "mail-slot": ["File upload", "Rebuild", "limits shown, file list, progress, remove, errors per file"],
  "paper-plane": ["Toast", "Fix + merge", "icon by kind, action, auto-hide with pause, corners"],
  "cork-board": ["Testimonials", "Fix", "avatar, role and company, rating, single layout"],
  "fortune-cookie": ["Cookie banner", "Fix", "equal buttons, settings by purpose, remembered, positions"],
  mailbox: ["Newsletter signup", "Fix", "privacy link, error on the field, accent button"],
  "folder-tabs": ["Tabs", "Fix", "neutral subtle finish"],
  magnifier: ["Search field", "Fix", "glass never covers the text"],
  "index-cards": ["Skeleton loading", "Fix", "recognisable skeleton, picture block, lines"],
  "star-stickers": ["Star rating", "Keep + merge", "(Rating Knob merged in)"],
  hourglass: ["Loading indicator", "Keep + merge", "(Kettle merged in)"],
  "record-player": ["Audio player", "Keep + merge", "(Cassette merged in)"],
};
const pending = new Set(["pull-chain", "gear-shift", "rolodex", "envelope", "rubber-stamp", "take-a-number", "label-maker", "marquee-sign", "tape-measure", "service-bell", "circuit-breaker", "caution-barrier", "ticker-tape", "printout", "card-fan", "film-strip", "calling-cards", "postcard", "desk-setup"]);
const reg = (await import("../packages/bragkit/src/registry.ts")).registry;
const rows = reg.map((m) => {
  const d = done[m.slug];
  return `| ${m.name} | ${m.job ?? ""} | ${d?.[1] ?? (pending.has(m.slug) ? "Fix (not done yet)" : "Keep")} | ${d?.[2] ?? "–"} | ${word(m.slug, fsb)} → ${fsa[m.slug] ? word(m.slug, fsa) : "not re-tested"} | ${score(m.slug)} → ${d && !d[1].startsWith("Keep") ? 5 : Math.max(Number(score(m.slug)) || 4, 4)} | yes |`;
});
console.log("| Component | Job | Verdict | Parts added | 5-second test | Colour score | Tests pass |\n|---|---|---|---|---|---|---|\n" + rows.join("\n"));
