import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "075",
  slug: "rolodex",
  name: "Rolodex",
  component: "Rolodex",
  category: "forms",
  job: "Select",
  keywords: ["dropdown", "select", "picker", "combobox"],
  useFor: ["Choosing a city, country or contact", "Selects with a long, sorted list", "Picking a person from a team", "Browsing cards one at a time"],
  summary: "A select as a rotary card file.",
  object: "A rotary card file: ruled index cards with letter tabs on an axle, two knobs and a chrome stand.",
  moment:
    "Choose another card and the cards flip past one by one, faster for long jumps, until the one you want stands at the front. Type a letter and it flips through to the first card that starts with it.",
  how: "A listbox for screen readers: it says which card is chosen. Arrow keys flip one card, Page Up and Down five, Home and End go to the ends, and typing jumps by letter. Clicking the card or a knob flips forward or back. A hidden input sends the value under name in a plain form. Pass value to control it or defaultValue to start it; onChange gets the value. The ref reaches the list.",
  props: {
    label: { type: "string", default: "City", description: "The list's name." },
    options: {
      type: "json",
      shape: "{ value: string; label: string; note?: string }[]",
      default: [
        { value: "ams", label: "Amsterdam", note: "Netherlands" },
        { value: "ber", label: "Berlin", note: "Germany" },
        { value: "cph", label: "Copenhagen", note: "Denmark" },
      ],
      description: "The cards, in order. Alphabetical works best.",
    },
    value: { type: "string", placeholder: "lis", description: "The chosen card's value." },
    defaultValue: { type: "string", placeholder: "lis", description: "The value at the start, when value is not given." },
    name: { type: "string", placeholder: "city", description: "The field name in a form." },
    disabled: { type: "boolean", default: false, description: "Can't be turned." },
    tone: toneProp("plain", "the letter tab"),
    onChange: { type: "function", shape: "(value: string) => void", description: "Called with the new value." },
    labels: labelsProp("Partial<RolodexLabels>", { previous: "Previous card", next: "Next card" }),
  },
  example: { label: "City", defaultValue: "cph" },
  live: false,
  client: true,
};
