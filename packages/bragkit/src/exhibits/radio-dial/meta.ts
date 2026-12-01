import { toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "055",
  slug: "radio-dial",
  name: "Radio Dial",
  component: "RadioDial",
  category: "ai",
  job: "Model picker",
  keywords: ["select", "options", "ai model", "choose"],
  useFor: ["Choosing an AI model", "A speed or quality setting", "Picking a plan or a mode", "Choosing a playlist or a channel"],
  summary: "A radio tuning dial for choosing one of a few options.",
  object: "The lit glass tuning scale of an old walnut radio, with a red needle and a knurled tuning knob.",
  moment: "Drag along the glass, click a station or use the arrow keys: the needle slides along the band with a little overshoot, and the knob turns with it.",
  how: "The stations are real radio buttons in a radio group, so arrow keys move between them and a plain form sends the value under name. Pass value to control it or defaultValue to start it; onChange gets the value. Each station's note shows under the glass. The ref reaches each radio button.",
  props: {
    label: { type: "string", default: "Model", description: "The dial's name, on the glass and for screen readers." },
    stations: {
      type: "json",
      shape: "{ value: string; label: string; note?: string }[]",
      default: [
        { value: "fast", label: "Fast", note: "Quick answers to simple questions" },
        { value: "balanced", label: "Balanced", note: "Good for most everyday tasks" },
        { value: "deep", label: "Deep", note: "Thinks longer about hard problems" },
      ],
      description: "Two to eight stations, left to right.",
    },
    value: { type: "string", placeholder: "balanced", description: "The tuned station's value." },
    name: { type: "string", placeholder: "model", description: "The field name in a form." },
    disabled: { type: "boolean", default: false, description: "Can't be tuned." },
    tone: toneProp("plain", "the needle"),
    onChange: { type: "function", shape: "(value: string) => void", description: "Called with the new value." },
  },
  example: { label: "Model", value: "balanced" },
  live: false,
  client: true,
};
