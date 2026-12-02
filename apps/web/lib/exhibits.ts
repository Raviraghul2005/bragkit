import { categories, inCategory, registry, type CategoryInfo, type ExhibitMeta, type PropSpec } from "bragkit/registry";

export { categories, inCategory, registry };
export type { CategoryInfo, ExhibitMeta, PropSpec };

export type Values = Record<string, unknown>;

/** The plain name of a category: "shop" is "Shop and pay". */
export function categoryName(slug: string): string {
  return categories.find((c) => c.slug === slug)?.name ?? slug;
}

/** A category gets its own filter, section and page once it holds this many components. */
export const MIN_IN_CATEGORY = 4;

/** The categories the site shows on their own, in order. */
export function shownCategories(): CategoryInfo[] {
  return categories.filter((c) => inCategory(c.slug).length >= MIN_IN_CATEGORY);
}

export function categoryBySlug(slug: string): CategoryInfo | undefined {
  return categories.find((c) => c.slug === slug);
}

export function bySlug(slug: string): ExhibitMeta | undefined {
  return registry.find((m) => m.slug === slug);
}

/** The exhibit before and after, wrapping round: walking to the next room. */
export function neighbours(slug: string): { prev: ExhibitMeta; next: ExhibitMeta } {
  const i = registry.findIndex((m) => m.slug === slug);
  const n = registry.length;
  return { prev: registry[(i - 1 + n) % n], next: registry[(i + 1) % n] };
}

/** The TypeScript type of a prop, as text for the props table. */
export function typeText(spec: PropSpec): string {
  switch (spec.type) {
    case "enum":
      return spec.options.map((o) => `"${o}"`).join(" | ");
    case "json":
    case "function":
      return spec.shape;
    default:
      return spec.type;
  }
}

export function defaultText(spec: PropSpec): string {
  if (spec.type === "function" || spec.default === undefined) return "";
  return spec.type === "json" ? "" : JSON.stringify(spec.default);
}

/** Props every component takes, for the bottom of each props table. */
export const sharedProps: Array<[name: string, type: string, note: string]> = [
  ["theme", '"light" | "dark" | "auto"', "Default: follows the page (dark under data-theme=\"dark\"). auto follows the system."],
  ["color", "string", "The colour, as any CSS colour: color=\"#2563eb\". Painted parts take it, tinted parts a little of it. Same as setting --bk-accent."],
  ["className, style, id", "", "Passed to the outer element. style takes bragkit variables such as --bk-accent and --bk-scale."],
  ["--bk-scale", "CSS variable", "The size: 1 is normal, 0.8 smaller, 1.25 bigger. Set it in style or your CSS; the whole object scales."],
];


/**
 * Website-only extras for the demos, on top of each exhibit's example. The owner asked for two real
 * covers: "My World 2.0" on Now Playing, and Theodor von Holst's 1831 Frankenstein frontispiece
 * (public domain) on Currently Reading. The images live in `apps/web/public`, never in the package,
 * and the package examples stay free of them. They are ordinary values: the room's props panel
 * shows them and can clear them. Only add props here, never a value that overrides another
 * control (a fixed `color` would leave the colour swatches doing nothing).
 */
const demoExtras: Record<string, Values> = {
  "now-playing": { cover: "/assets/now-playing-cover.png" },
  "currently-reading": { cover: "/assets/currently-reading-cover.jpg" },
};

/** The props a demo shows: the exhibit's example plus the site's extras. */
export function demoProps(meta: ExhibitMeta): Values {
  return { ...meta.example, ...demoExtras[meta.slug] };
}

/** Each prop's default, where it has one. */
export function defaultValues(meta: ExhibitMeta): Values {
  const values: Values = {};
  for (const [name, spec] of Object.entries(meta.props)) {
    if (spec.type !== "function" && spec.default !== undefined) values[name] = structuredClone(spec.default);
  }
  return values;
}

/** The starting values of the props panel: defaults, then the demo on top. */
export function startValues(meta: ExhibitMeta): Values {
  return { ...defaultValues(meta), ...structuredClone(demoProps(meta)) };
}

function literal(value: unknown, indent: string): string {
  // A long list is shown by its first entries, so the code stays readable.
  if (Array.isArray(value) && value.length > 8) {
    const head = value.slice(0, 3).map((v) => JSON.stringify(v).replace(/"(\w+)":/g, "$1: ").replace(/,(?=\S)/g, ", "));
    return `[
${indent}  ${head.join(`,
${indent}  `)},
${indent}  // …and ${value.length - 3} more
${indent}]`;
  }
  const flat = JSON.stringify(value);
  const text = flat.length <= 60 ? flat.replace(/([{,])"(\w+)":/g, "$1 $2: ").replace(/^\{ /, "{ ").replace(/\}$/, " }") : JSON.stringify(value, null, 2).replace(/"(\w+)":/g, "$1:");
  return text.split("\n").join(`\n${indent}`).replace(/\{ +/g, "{ ").replace(/\[\{/g, "[{");
}

/** The JSX for the current values. Props that still have their default are left out. */
export function codeFor(meta: ExhibitMeta, values: Values, extra: { theme?: string; color?: string } = {}): string {
  const parts: string[] = [];
  for (const [name, spec] of Object.entries(meta.props)) {
    if (spec.type === "function") continue;
    const value = values[name];
    if (value === undefined || value === "" || value === null) continue;
    if (JSON.stringify(value) === JSON.stringify(spec.default)) continue;
    if (typeof value === "string") parts.push(`${name}=${JSON.stringify(value)}`);
    else if (value === true) parts.push(name);
    else if (typeof value === "number" || value === false) parts.push(`${name}={${value}}`);
    else parts.push(`${name}={${literal(value, "  ")}}`);
  }
  if (extra.theme) parts.push(`theme="${extra.theme}"`);
  if (extra.color) parts.push(`color="${extra.color}"`);

  const oneLine = parts.length ? `<${meta.component} ${parts.join(" ")} />` : `<${meta.component} />`;
  const tag = oneLine.length <= 58 && !oneLine.includes("\n") ? oneLine : `<${meta.component}\n  ${parts.join("\n  ")}\n/>`;
  return `import { ${meta.component} } from "bragkit"\n\n${tag}`;
}
