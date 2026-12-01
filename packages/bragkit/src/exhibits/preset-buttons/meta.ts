import { toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "072",
  slug: "preset-buttons",
  name: "Preset Buttons",
  component: "PresetButtons",
  category: "controls",
  job: "Radio choice",
  keywords: ["radio", "options", "size picker", "choose one"],
  useFor: ["Choosing a size or a variant", "Picking one option from a few", "Speed or quality settings", "Filters with one choice"],
  summary: "A choice of one, as the preset keys on an old radio.",
  object: "A row of cream piano-key preset buttons in a black bezel, like the station keys on an old car radio.",
  moment: "Press a key: it sinks and stays down with its edge lit, and the key that was down jumps back up with a spring.",
  how: "The keys are real radio buttons in a labelled group, so arrow keys move between them and a plain form sends the chosen value under name. Pass value to control it or defaultValue to start it; onChange gets the value. Two to six keys with short labels. The ref reaches each radio button.",
  props: {
    label: { type: "string", default: "Size", description: "Over the keys, and the group's name." },
    options: {
      type: "json",
      shape: "{ value: string; label: string }[]",
      default: [
        { value: "s", label: "S" },
        { value: "m", label: "M" },
        { value: "l", label: "L" },
        { value: "xl", label: "XL" },
      ],
      description: "Two to six keys, left to right.",
    },
    value: { type: "string", placeholder: "m", description: "The pressed key's value." },
    defaultValue: { type: "string", placeholder: "m", description: "The value at the start, when value is not given." },
    name: { type: "string", placeholder: "size", description: "The field name in a form." },
    disabled: { type: "boolean", default: false, description: "Can't be pressed." },
    tone: toneProp("plain", "the lit edge"),
    onChange: { type: "function", shape: "(value: string) => void", description: "Called with the new value." },
  },
  example: { label: "Size", defaultValue: "m" },
  live: false,
  client: true,
};
