import { toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "071",
  slug: "fader",
  name: "Fader",
  component: "Fader",
  category: "controls",
  job: "Slider",
  keywords: ["range", "slider", "volume", "input range"],
  useFor: ["Volume and audio levels", "Any value slider in settings", "Filters such as price or distance", "Strength or speed settings"],
  summary: "A slider as a mixing-desk fader.",
  object: "A channel fader on a dark aluminium mixing desk: a metal cap with rubber grips in a slot, a printed scale and a small LED readout.",
  moment:
    "Drag the cap: it slides along the slot a beat behind your finger, as if it had weight, and snaps to its steps; the level line and the LED follow it.",
  how: "A real range input lies over the slot with a thumb the size of the cap, so mouse, touch, arrow keys, Page Up and Down, Home and End, forms and screen readers all work as usual; the readout is its spoken value. Pass value to control it or defaultValue to start it; onChange gets the number. The ref reaches the input.",
  props: {
    label: { type: "string", default: "Volume", description: "Printed on the panel, and its name." },
    value: { type: "number", min: 0, max: 100, step: 1, description: "The value. Leave it out to let it keep its own." },
    defaultValue: { type: "number", default: 70, min: 0, max: 100, step: 1, description: "The value at the start." },
    min: { type: "number", default: 0, min: -100, max: 100, step: 1, description: "The lowest value." },
    max: { type: "number", default: 100, min: 1, max: 1000, step: 1, description: "The highest value." },
    step: { type: "number", default: 1, min: 1, max: 50, step: 1, description: "The steps it snaps to." },
    marks: { type: "number", default: 10, min: 1, max: 20, step: 1, description: "How many spaces the scale is printed in." },
    unit: { type: "string", default: "", placeholder: "%", description: "After the number on the readout." },
    name: { type: "string", placeholder: "volume", description: "The field name in a form." },
    disabled: { type: "boolean", default: false, description: "Can't be moved." },
    tone: toneProp("plain", "the LED and the level"),
    onChange: { type: "function", shape: "(value: number) => void", description: "Called with the new value." },
  },
  example: { label: "Volume", defaultValue: 70, unit: "%" },
  live: false,
  client: true,
};
