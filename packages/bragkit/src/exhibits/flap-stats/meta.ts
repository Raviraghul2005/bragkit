import { toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "059",
  slug: "flap-stats",
  name: "Flap Stats",
  component: "FlapStats",
  category: "data",
  job: "Stats",
  keywords: ["numbers", "split flap", "metrics"],
  useFor: ["Numbers on a landing page", "Dashboard figures", "Live counters that update", "Event and launch stats"],
  summary: "A split-flap board of figures.",
  object: "A black split-flap board, like a station departures board, showing a few labelled figures.",
  moment:
    "When it comes into view every figure rattles through the digits and lands on its value, one column after another. When a value changes later, only the cells that differ flip.",
  how: 'Pass stats with a label and a value. Numbers get thousands separators (locale); strings are shown as given, so "99.9%" or "4.8/5" work. It is a description list, and screen readers hear the final value, never the rattle. The resting state is the real number.',
  props: {
    title: { type: "string", placeholder: "This year", description: "Over the board." },
    stats: {
      type: "json",
      shape: "{ label: string; value: number | string }[]",
      default: [
        { label: "Orders shipped", value: 12480 },
        { label: "Uptime", value: "99.98%" },
        { label: "Countries", value: 42 },
      ],
      description: "The figures, top to bottom.",
    },
    locale: { type: "string", default: "en-US", description: "How numbers are written." },
    tone: toneProp("plain", "the labels and the lamp line"),
  },
  example: {
    stats: [
      { label: "Orders shipped", value: 12480 },
      { label: "Uptime", value: "99.98%" },
      { label: "Countries", value: 42 },
    ],
  },
  live: false,
  client: true,
};
