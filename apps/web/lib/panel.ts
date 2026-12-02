import type { ExhibitMeta, PropSpec } from "bragkit/registry";
import type { Values } from "./exhibits";
import { panelConfig } from "./panel-config";

/**
 * The personalisation panel on each component page: which control each prop gets, its plain
 * label, its group, and the example presets. Everything is worked out from the prop's meta, with
 * the per-component choices in `panel-config.ts` on top.
 */

export type Kind =
  | "text"
  | "long"
  | "number"
  | "amount"
  | "boolean"
  | "choice"
  | "multi"
  | "date"
  | "datetime"
  | "time"
  | "month"
  | "image"
  | "url"
  | "strings"
  | "list"
  | "object"
  | "hidden";

export interface FieldUI {
  /** The plain label: "Song", "Yearly price". Default: the prop name in words. */
  label?: string;
  /** The group heading it sits under. */
  group?: string;
  /** A one-line hint under the control. Default: the prop's description. "" for none. */
  hint?: string;
  kind?: Kind;
  options?: readonly string[];
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
  /** For a list or an object: the fields of each item, in order. Keys left out are inferred. */
  fields?: Record<string, FieldUI>;
  /** For a list: the word for one item ("Plan", "Feature"). */
  item?: string;
  /** For a list: what a new item starts as. */
  blank?: unknown;
  /** For an object whose keys are yours (rows of a keyboard): the control for every value, and its word ("Row"). */
  each?: FieldUI;
  /** For a list that also takes plain words ("1 site" or { text, included }): the field a word goes in. */
  fromString?: string;
}

export interface Preset {
  name: string;
  values: Values;
}

export interface PanelUI {
  fields?: Record<string, FieldUI>;
  /** Two to four example contents, filled in one click. */
  presets?: Preset[];
  /** Group order, when the usual order (Content first, Words last) is not right. */
  order?: string[];
}

export interface ResolvedField extends FieldUI {
  name: string;
  kind: Kind;
  label: string;
  group: string;
  hint: string;
}

/** "maxRows" → "Max rows", "href" → "Link". */
export function words(name: string): string {
  const known: Record<string, string> = { labels: "Words", variant: "Layout", href: "Link", src: "Image", alt: "Image text", id: "ID", url: "Link", cta: "Button" };
  if (known[name]) return known[name];
  const spaced = name.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase();
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

const FORM = new Set(["name", "disabled", "required", "action", "autoFocus", "autoComplete", "noReset", "readOnly", "type"]);
const LIMITS = new Set(["min", "max", "step", "minLength", "maxLength", "maxSize", "maxFiles"]);
const STARTS: Record<string, string> = { defaultValue: "Starts at", defaultChecked: "Starts on", defaultPressed: "Starts pressed", defaultOpen: "Open at the start" };
const LAYOUT = new Set(["variant", "layout", "columns", "position", "level", "align", "lines", "maxRows", "media", "split", "side", "size", "logos"]);
const BEHAVIOUR = /^(duration|speed|delay|resetAfter|readFor|interval|max|min|step|seconds|maxLength|maxSize|maxFiles|fresh|single|defaultOpen|loading|busy|animate|paused|live|remember|multiple|accept|digits|charset|mask|status|reset)$/;
const IMAGE = /^(cover|src|image|avatar|photo|picture|logo)$/;
const URL_NAME = /(^href$|Href$|^url$|Url$|^link$)/;

/** The kind of control a value of this prop gets, guessed from its type and its example. */
function guessKind(name: string, spec: PropSpec, sample: unknown): Kind {
  switch (spec.type) {
    case "function":
      return "hidden";
    case "boolean":
      return "boolean";
    case "number":
      return "number";
    case "enum":
      return "choice";
    case "string":
      if (IMAGE.test(name)) return "image";
      if (URL_NAME.test(name)) return "url";
      return typeof sample === "string" && sample.length > 48 ? "long" : "text";
    case "json": {
      const v = sample ?? spec.default;
      if (Array.isArray(v) || /\[\]$/.test(spec.shape.trim())) return v && Array.isArray(v) && v.every((x) => typeof x === "string") ? "strings" : "list";
      return "object";
    }
  }
  return "text";
}

function guessGroup(name: string, spec: PropSpec, kind: Kind): string {
  if (name === "labels") return "Words";
  if (FORM.has(name)) return "Form";
  if (LIMITS.has(name)) return "Limits";
  if (LAYOUT.has(name)) return "Layout";
  if (BEHAVIOUR.test(name) || kind === "boolean") return "Behaviour";
  if (spec.type === "enum") return "Content";
  return "Content";
}

/** Every editable field of a component, resolved. */
export function fieldsFor(meta: ExhibitMeta, sample: Values): ResolvedField[] {
  const ui = panelConfig[meta.slug]?.fields ?? {};
  const twin = (name: string) => `default${name.charAt(0).toUpperCase()}${name.slice(1)}`;
  return Object.entries(meta.props)
    .map(([name, spec]) => {
      const u = ui[name] ?? {};
      const controlled = twin(name) in meta.props;
      const kind = u.kind ?? (controlled ? "hidden" : guessKind(name, spec, sample[name]));
      const group = u.group ?? guessGroup(name, spec, kind);
      const range = spec.type === "number" ? { min: spec.min, max: spec.max, step: spec.step ?? 1 } : {};
      const options = spec.type === "enum" ? spec.options : undefined;
      const hint = u.hint ?? (name === "labels" ? "Replace any word, to translate it. Words you leave alone keep their English default." : spec.description);
      return { ...range, options, placeholder: spec.type === "string" ? spec.placeholder : undefined, ...u, name, kind, group, label: u.label ?? STARTS[name] ?? words(name), hint } as ResolvedField;
    })
    .filter((f) => f.kind !== "hidden");
}

const CLOSED = new Set(["Form", "Words", "Advanced"]);

/** The fields in their groups, most important first. Form, Advanced and Words start closed. */
export function groupsFor(meta: ExhibitMeta, fields: ResolvedField[]): Array<{ name: string; open: boolean; fields: ResolvedField[] }> {
  const order = panelConfig[meta.slug]?.order;
  const names: string[] = [];
  for (const f of fields) if (!names.includes(f.group)) names.push(f.group);
  const rank = (g: string) => {
    if (order?.includes(g)) return order.indexOf(g);
    const tail = ["Layout", "Limits", "Behaviour", "Form", "Advanced", "Words"].indexOf(g);
    return tail === -1 ? (g === "Content" ? -1 : 0) + (order?.length ?? 0) : 100 + tail;
  };
  names.sort((a, b) => rank(a) - rank(b) || names.indexOf(a) - names.indexOf(b));
  return names.map((name) => ({ name, open: !CLOSED.has(name), fields: fields.filter((f) => f.group === name) }));
}

export function presetsFor(slug: string): Preset[] {
  return panelConfig[slug]?.presets ?? [];
}

/** Pictures to try in an image field. Our own drawings, so nothing belongs to anyone else. */
export const SAMPLE_IMAGES: Array<{ name: string; src: string }> = [
  { name: "Sunset", src: "/samples/sunset.svg" },
  { name: "Sea", src: "/samples/sea.svg" },
  { name: "Forest", src: "/samples/forest.svg" },
  { name: "Night", src: "/samples/night.svg" },
];
