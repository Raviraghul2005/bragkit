import type { CSSProperties } from "react";

export type Theme = "light" | "dark" | "auto";
/** A different layout of the same object. Only some components have one; their docs say what it changes. */
export type Variant = "full" | "compact";
/**
 * How much of the real object shows. `subtle` (the default) is the convention-first version that
 * fits any site: light surfaces, readable text, shallow shadows, the object in small touches.
 * `full` is the showpiece, for portfolios and landing heroes. Both do the whole job.
 */
export type Finish = "subtle" | "full";

/** Inline styles, plus any CSS variable such as `--bk-accent`. */
export type BragStyle = CSSProperties & { [variable: `--${string}`]: string | number | undefined };

/**
 * Props every component and primitive takes. To make one bigger or smaller, set the CSS variable
 * `--bk-scale` (1 is the normal size): `style={{ "--bk-scale": 0.8 }}`, or in your own CSS. Every
 * length inside a component is in em, so the whole object scales together.
 */
export interface BaseProps {
  /** `light`, `dark` or `auto` (follows the system). Default: follows the page, which is dark under `[data-theme="dark"]`. */
  theme?: Theme;
  className?: string;
  style?: BragStyle;
  id?: string;
  /** `subtle` (default) fits any site; `full` shows more of the real object. Both do the whole job. */
  finish?: Finish;
  /**
   * The component's colour, as any CSS colour: `color="#2563eb"`. The painted parts take it and the
   * tinted parts a little of it; words on it stay readable. The same as setting `--bk-accent` in CSS.
   */
  color?: string;
}

export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

/** The attributes of an exhibit's root element. */
export function root(name: string, props: BaseProps, extra?: string) {
  return {
    id: props.id,
    className: cx("bk", `bk-${name}`, extra, props.className),
    style: withColor(props),
    "data-bk-theme": props.theme,
    "data-finish": props.finish ?? "subtle",
  };
}

/** The inline style of a root: the `color` prop as `--bk-accent`, then the caller's own style on top. */
export function withColor(props: { color?: string; style?: BragStyle }): BragStyle | undefined {
  if (!props.color) return props.style;
  return { "--bk-accent": props.color, ...props.style };
}

export function clamp(value: number, min: number, max: number): number {
  return Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : min;
}

/** The words a component shows: its English defaults, with any the caller passed on top. */
export function words<T extends { [K in keyof T]: string }>(defaults: T, given?: Partial<T>): T {
  if (!given) return defaults;
  const out = { ...defaults };
  for (const key in given) if (typeof given[key] === "string") out[key] = given[key] as T[typeof key];
  return out;
}

/** Fills `{name}` holes in a label: fill("Postcard from {place}", { place: "Lisbon" }). */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (hole, key: string) => (key in values ? String(values[key]) : hole));
}

/**
 * A link address with the schemes that run code removed (`javascript:`, `vbscript:`, `data:`), so
 * an address that came from your users cannot run a script when clicked. Returns undefined for
 * those, and the component then shows plain text instead of a link.
 */
export function safeHref(url: string | undefined | null): string | undefined {
  if (url == null || url === "") return undefined;
  const bare = String(url).replace(/[\u0000- \u007f-\u009f]/g, "").toLowerCase();
  return /^(javascript|vbscript|data):/.test(bare) ? undefined : String(url);
}

/** An image address: like `safeHref`, but `data:image/...` pictures are allowed. */
export function safeSrc(url: string | undefined | null): string | undefined {
  if (url == null || url === "") return undefined;
  const bare = String(url).replace(/[\u0000- \u007f-\u009f]/g, "").toLowerCase();
  if (/^data:image\/(png|jpe?g|gif|webp|avif|svg\+xml)[;,]/.test(bare)) return String(url);
  return safeHref(url);
}

/** An image address as a CSS `url(...)`, with the characters that could end it escaped. */
export function cssUrl(url: string | undefined | null): string | undefined {
  const src = safeSrc(url);
  return src ? `url("${src.replace(/["'\\\n\r()]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase().padStart(2, "0")}`)}")` : undefined;
}

/**
 * How much to shrink big text so a long value still fits its object: 1 while it fits in `room`
 * characters a line over `lines` lines, then in proportion, never below 0.55. The longest single
 * word must fit on one line, since words only break when nothing else works.
 */
export function fit(text: unknown, room: number, lines = 1): number {
  const s = String(text ?? "").trim();
  const longest = Math.max(0, ...s.split(/\s+/).map((w) => w.length));
  const len = Math.max(longest, Math.ceil(s.length / lines));
  return len > room ? Math.max(0.55, Math.round((room / len) * 100) / 100) : 1;
}

/** A number as money: the sign before the currency (-$5.00, not $-5.00), and a dash for no number. */
export function money(n: number, currency: string, digits: number | "auto" = 2): string {
  if (!Number.isFinite(n)) return "–";
  const abs = Math.abs(n);
  const body = digits === "auto" ? (Number.isInteger(abs) ? String(abs) : abs.toFixed(2)) : abs.toFixed(digits);
  return `${n < 0 ? "-" : ""}${currency}${body}`;
}
