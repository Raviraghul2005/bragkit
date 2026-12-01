import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "042",
  slug: "map-pin",
  name: "Map Pin",
  component: "MapPin",
  category: "events",
  job: "Location",
  keywords: ["map", "address", "place", "directions"],
  useFor: ["Find us sections", "Shop and office locations", "Event venues", "Where I am now"],
  summary: "A push pin dropped on a paper map.",
  object: "A red push pin stuck in a paper map that is pinned to a cork board.",
  moment: "When it comes into view the pin drops in from above, bounces once and settles with its shadow; then the label beside it unfolds. Tap the pin and it drops again.",
  how: "The map is a drawn town, not a real map, so it loads nothing and shows nobody's address by accident. Pass the place and a note for the label, href to make the label a link (to your map service of choice), and x and y (0 to 100) to place the pin.",
  props: {
    place: { type: "string", default: "Studio", description: "The place, on the label by the pin." },
    note: { type: "string", placeholder: "14 Mill Lane", description: "A small line under it." },
    href: { type: "string", placeholder: "https://", description: "Makes the label a link." },
    x: { type: "number", default: 46, min: 0, max: 100, step: 1, description: "Where the pin sits across the map." },
    y: { type: "number", default: 52, min: 0, max: 100, step: 1, description: "Where the pin sits down the map." },
    tone: toneProp("plain", "the pin (plain is red) and the board"),
    labels: labelsProp("Partial<MapPinLabels>", { drop: "Drop the pin on {place} again" }),
  },
  example: { place: "Our studio", note: "14 Mill Lane · Mon–Fri", x: 46, y: 56 },
  live: false,
  client: true,
};
