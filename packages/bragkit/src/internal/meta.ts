import type { Tone } from "./base";

/** The category slugs. Each is also a URL on the website: /components/<slug>. */
export type Category = "controls" | "forms" | "landing" | "status" | "ai" | "shop" | "events" | "data" | "media" | "personal";

/** One prop of an exhibit, described well enough for the website to build a control for it. */
export type PropSpec =
  | { type: "string"; default?: string; placeholder?: string; description: string }
  | { type: "number"; default?: number; min: number; max: number; step?: number; description: string }
  | { type: "boolean"; default?: boolean; description: string }
  | { type: "enum"; options: readonly string[]; default?: string; description: string }
  | { type: "tone"; default?: Tone; description: string }
  /** Arrays and objects. `shape` is the TypeScript type, as text. */
  | { type: "json"; shape: string; default?: unknown; description: string }
  /** Callbacks. Documented, not editable on the site. */
  | { type: "function"; shape: string; description: string };

export interface ExhibitMeta {
  /** Catalogue number, "007". */
  number: string;
  /** URL name and the subpath import: `bragkit/<slug>`. */
  slug: string;
  /** "Visitors' Book". */
  name: string;
  /** The named export, "VisitorsBook". */
  component: string;
  category: Category;
  /** Real uses, for the "Use it for" line: "Loyalty cards", "Habit streaks". Two to four. */
  useFor: string[];
  /** The job it does, in the words a developer searches for: "Pricing table", "File upload". */
  job?: string;
  /** More words people search for: "otp, verification code". */
  keywords?: string[];
  /** Jobs it is the wrong choice for, with what to use instead: "A comparison table of many features". */
  avoidFor?: string[];
  /** One line for the placard. */
  summary: string;
  /** The real-world object it is. */
  object: string;
  /** The one thing it does when touched. */
  moment: string;
  /** Two or three plain sentences on how it works. */
  how: string;
  props: Record<string, PropSpec>;
  /** The props of the default demo. Invented, plausible data. */
  example: Record<string, unknown>;
  /** True only if it can read real live data. */
  live: boolean;
  /** True when it runs in the browser (interaction or timers); false when it is a server component. */
  client: boolean;
}

export const toneProp = (def: Tone, what = "the component"): PropSpec => ({
  type: "tone",
  default: def,
  description: `Colour of ${what}.`,
});

/** Words a component shows that are not data, as one prop. Every key has an English default. */
export const labelsProp = (shape: string, defaults: Record<string, string>): PropSpec => ({
  type: "json",
  shape,
  default: defaults,
  description: "The words it shows, so you can translate them. Any key you leave out keeps its default.",
});

/** The finish every component takes: how much of the real object shows. Give `full` its own words. */
export const finishProp = (full: string): PropSpec => ({
  type: "enum",
  options: ["subtle", "full"],
  default: "subtle",
  description: `subtle fits any site: light surfaces, readable text, the object in small touches. full: ${full}`,
});
