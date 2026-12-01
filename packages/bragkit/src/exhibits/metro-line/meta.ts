import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "079",
  slug: "metro-line",
  name: "Metro Line",
  component: "MetroLine",
  category: "status",
  job: "Steps",
  keywords: ["stepper", "progress steps", "wizard", "checkout steps"],
  useFor: ["Checkout steps", "Onboarding steps", "Forms in several parts", "Order tracking"],
  summary: "Steps as a metro line map, with a train at the current station.",
  object: "A metro line map: a thick line in the line's colour, white station rings and a small train.",
  moment:
    "Move to the next step and the train runs along the line to the next station, the line filling in behind it, and the station ring fills as it arrives.",
  how: 'An ordered list in a nav, with aria-current="step" on the current station and "done" read after the finished ones. Pass the steps and current (from 0). With onStep, finished stations become buttons so the visitor can go back. Two to six steps.',
  props: {
    steps: { type: "json", shape: "string[]", default: ["Cart", "Delivery", "Payment", "Confirm"], description: "The station names, in order." },
    current: { type: "number", default: 1, min: 0, max: 5, step: 1, description: "The station the train is at, from 0." },
    tone: toneProp("plain", "the line"),
    onStep: { type: "function", shape: "(index: number) => void", description: "Lets the visitor go back to a finished step." },
    labels: labelsProp("Partial<MetroLineLabels>", { steps: "Steps", done: "done" }),
  },
  example: { steps: ["Cart", "Delivery", "Payment", "Confirm"], current: 2 },
  live: false,
  client: true,
};
