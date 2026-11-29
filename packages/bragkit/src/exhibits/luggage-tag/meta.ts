import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "041",
  slug: "luggage-tag",
  name: "Luggage Tag",
  component: "LuggageTag",
  category: "travel",
  useFor: ["Trip summaries", "Travel blog author cards", "Booking references", "Contact details"],
  summary: "A leather luggage tag that turns over to show its card.",
  object: "A stitched leather luggage tag on a strap with a buckle, with a clear window on the back.",
  moment: "Press it and the tag swings round on its strap to show the paper card behind its window, then settles.",
  how: "The front shows a word pressed into the leather and the route; the back shows the name, from, to and any extra lines you pass, such as a booking reference. It is one button that turns it over (aria-pressed says which side shows).",
  props: {
    title: { type: "string", default: "Travel", description: "Pressed into the leather on the front." },
    name: { type: "string", default: "A. Traveller", description: "On the card behind the window." },
    from: { type: "string", placeholder: "Lisbon", description: "Where from." },
    to: { type: "string", placeholder: "Tokyo", description: "Where to." },
    lines: { type: "json", shape: "string[]", default: [], description: "More lines for the card." },
    flipped: { type: "boolean", default: false, description: "Shows the card side." },
    tone: toneProp("plain", "the leather"),
    onFlip: { type: "function", shape: "(back: boolean) => void", description: "Called with the side now showing." },
    labels: labelsProp("Partial<LuggageTagLabels>", { turn: "Turn the tag over", name: "Name", from: "From", to: "To" }),
  },
  example: { title: "Lisbon", name: "A. Traveller", from: "Lisbon", to: "Tokyo", lines: ["Booking BK-1027"] },
  live: false,
  client: true,
};
