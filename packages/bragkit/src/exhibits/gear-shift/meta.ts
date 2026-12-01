import { toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "073",
  slug: "gear-shift",
  name: "Gear Shift",
  component: "GearShift",
  category: "controls",
  job: "Segmented control",
  keywords: ["toggle group", "monthly yearly", "segmented", "switch"],
  useFor: ["Monthly or yearly billing", "Switching between two or three views", "Mode switches: draft, review, live", "Speed settings"],
  summary: "A segmented control as a gear lever in a gate.",
  object: "A chrome gear lever with a black knob, in a leather boot, leaning in an arc-shaped gate on a dark console.",
  moment:
    "Choose a position: the lever throws across the gate with a springy overshoot and drops into the notch with a clunk, and the position's name lights up.",
  how: "Two to four positions. They are real radio buttons in a named group, so arrow keys move the lever and a plain form sends the value under name. Pass value to control it or defaultValue to start it; onChange gets the value. The ref reaches each radio button.",
  props: {
    label: { type: "string", default: "Billing", description: "The group's name for screen readers." },
    options: {
      type: "json",
      shape: "{ value: string; label: string }[]",
      default: [
        { value: "monthly", label: "Monthly" },
        { value: "yearly", label: "Yearly" },
      ],
      description: "Two to four positions, left to right.",
    },
    value: { type: "string", placeholder: "yearly", description: "The chosen value." },
    defaultValue: { type: "string", placeholder: "yearly", description: "The value at the start, when value is not given." },
    name: { type: "string", placeholder: "billing", description: "The field name in a form." },
    disabled: { type: "boolean", default: false, description: "Can't be moved." },
    tone: toneProp("plain", "the lit position"),
    onChange: { type: "function", shape: "(value: string) => void", description: "Called with the new value." },
  },
  example: { label: "Billing", defaultValue: "yearly" },
  live: false,
  client: true,
};
