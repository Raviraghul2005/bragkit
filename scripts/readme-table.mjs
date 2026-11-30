// Prints the README's component list, grouped by category, from each component's meta.ts.
// Usage: node scripts/readme-table.mjs   (paste the output between the README markers, or run with --write)
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const root = new URL("../packages/bragkit/src/", import.meta.url);
const registry = readFileSync(new URL("registry.ts", root), "utf8");
const cats = [...registry.matchAll(/\{ slug: "(\w+)", name: "([^"]+)", line: "([^"]+)" \}/g)].map((m) => ({ slug: m[1], name: m[2], line: m[3] }));

const metas = readdirSync(new URL("exhibits/", root), { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => {
    const src = readFileSync(new URL(`exhibits/${d.name}/meta.ts`, root), "utf8");
    const get = (k) => src.match(new RegExp(`\\n  ${k}: (["'])((?:\\\\.|(?!\\1).)*)\\1`))?.[2]?.replace(/\\(["'])/g, "$1");
    return { number: get("number"), slug: get("slug"), name: get("name"), component: get("component"), category: get("category"), summary: get("summary") };
  })
  .sort((a, b) => a.number.localeCompare(b.number));

const site = "https://bragkit.vercel.app/components";
let out = `${metas.length} components in ${cats.length} categories. Try each one, change its props and copy the code at [bragkit.vercel.app/components](${site}).\n`;
for (const c of cats) {
  const list = metas.filter((m) => m.category === c.slug);
  if (!list.length) continue;
  out += `\n### ${c.name}\n\n${c.line}\n\n| Component | Import | What it is |\n|---|---|---|\n`;
  for (const m of list) out += `| [${m.name}](${site}/${m.slug}) | \`${m.component}\` | ${m.summary} |\n`;
}

if (process.argv.includes("--write")) {
  const path = new URL("../README.md", import.meta.url);
  const readme = readFileSync(path, "utf8");
  const start = readme.indexOf("<!-- components:start -->");
  const end = readme.indexOf("<!-- components:end -->");
  if (start < 0 || end < 0) throw new Error("README.md has no <!-- components:start --> / <!-- components:end --> markers");
  writeFileSync(path, `${readme.slice(0, start)}<!-- components:start -->\n${out}\n${readme.slice(end)}`);
  console.log(`README: ${metas.length} components written`);
} else {
  process.stdout.write(out);
}
