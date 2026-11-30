// Adds a new component to src/index.ts, src/registry.ts and src/styles.css.
// Usage, from packages/bragkit: node scripts/register.mjs <slug> <Component> [ExtraType,OtherType]
// The component's folder must exist: src/exhibits/<slug>/<Component>.tsx, <slug>.css and meta.ts.
// The registry test fails if a component is missing from any of the three files.
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const [slug, name, extra = ""] = process.argv.slice(2);
if (!slug || !name) {
  console.error("Usage: node scripts/register.mjs <slug> <Component> [ExtraType,OtherType]");
  process.exit(1);
}
for (const f of [`${name}.tsx`, `${slug}.css`, "meta.ts"]) {
  if (!existsSync(`src/exhibits/${slug}/${f}`)) throw new Error(`Missing src/exhibits/${slug}/${f}`);
}

const camel = slug.replace(/-(\w)/g, (_, c) => c.toUpperCase());
const insert = (file, marker, line) => {
  const text = readFileSync(file, "utf8");
  if (text.includes(line.trim())) return;
  if (!text.includes(marker)) throw new Error(`${file} has no ${marker}`);
  writeFileSync(file, text.replace(marker, `${line}\n${marker}`));
};

insert("src/registry.ts", "// @imports-end", `import { meta as ${camel} } from "./exhibits/${slug}/meta";`);
insert("src/registry.ts", "  // @list-end", `  ${camel},`);
const types = [`${name}Props`, ...extra.split(",").filter(Boolean)].join(", ");
insert(
  "src/index.ts",
  "// @exhibits-end",
  `export { ${name} } from "./exhibits/${slug}/${name}";\nexport type { ${types} } from "./exhibits/${slug}/${name}";`,
);
const styles = readFileSync("src/styles.css", "utf8");
const css = `@import "./exhibits/${slug}/${slug}.css";`;
if (!styles.includes(css)) writeFileSync("src/styles.css", `${styles.trimEnd()}\n${css}\n`);
console.log(`registered ${name} (${slug})`);
