import { labelsProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "092",
  slug: "magnifier",
  name: "Magnifier",
  component: "Magnifier",
  category: "forms",
  job: "Search field",
  keywords: ["search", "search bar", "find"],
  useFor: ["Search boxes", "Filtering a list as you type", "Search on a docs or help site", "Finding a product in a shop"],
  avoidFor: ["A full search page with filters"],
  summary: "A search field with a magnifying glass on it.",
  object: "A strip of paper with a magnifying glass lying on it: a ringed lens and a handle.",
  moment: "Type, and the glass slides along to the end of your words with a little spring, the last letters enlarged under the lens.",
  how: "A search form (role search) with a labelled search input, name q by default. onChange gets the text as it is typed; onSearch gets it on Enter. The glass and its enlarged letters are only a picture. The ref reaches the input.",
  props: {
    value: { type: "string", placeholder: "wool socks", description: "The search text." },
    defaultValue: { type: "string", placeholder: "wool socks", description: "The text at the start." },
    name: { type: "string", default: "q", description: "The field name in a form." },
    disabled: { type: "boolean", default: false, description: "Can't be typed in." },
    onChange: { type: "function", shape: "(value: string) => void", description: "Called after every change." },
    onSearch: { type: "function", shape: "(query: string) => void", description: "Called on Enter." },
    labels: labelsProp("Partial<MagnifierLabels>", { label: "Search", placeholder: "Search the shop" }),
  },
  example: { defaultValue: "wool socks" },
  live: false,
  client: true,
};
