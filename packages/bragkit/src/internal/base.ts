import type { CSSProperties } from "react";

/** Colour of an exhibit. Tones keep their colours in the dark theme; `plain` follows it. */
export type Tone = "apricot" | "lilac" | "mint" | "rose" | "cobalt" | "plain";
export type Theme = "light" | "dark" | "auto";
/** A different layout of the same object. Only some components have one; their docs say what it changes. */
export type Variant = "full" | "compact";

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
}

export interface ToneProps {
  /** `apricot`, `lilac`, `mint`, `rose`, `cobalt` or `plain`. */
  tone?: Tone;
}

export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

/** The attributes of an exhibit's root element. */
export function root(name: string, props: BaseProps & ToneProps, extra?: string) {
  return {
    id: props.id,
    className: cx("bk", `bk-${name}`, extra, props.className),
    style: props.style,
    "data-tone": props.tone,
    "data-bk-theme": props.theme,
  };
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
