import { toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "095",
  slug: "cork-board",
  name: "Cork Board",
  component: "CorkBoard",
  category: "landing",
  useFor: ["Testimonials on a landing page", "Reviews and quotes", "Notes from a team or a class", "Ideas on a project page"],
  summary: "Testimonials as notes pinned to a cork board.",
  object: "A framed cork board with notes on different papers, each held by a coloured push pin.",
  moment: "Point at a note, or move to it with Tab, and it lifts off its pin toward you, straightens and casts a deeper shadow.",
  how: "A named section with a list of figures: each quote is a blockquote with its author in the figcaption, so screen readers read who said what. Notes cycle through six papers and pins and wrap into as many columns as fit. A server component: no script. Use real quotes only; the demo's are made up, about an invented bakery.",
  props: {
    notes: {
      type: "json",
      shape: "{ quote: string; name: string; role?: string }[]",
      default: [
        { quote: "The sourdough is worth the queue. Every single Saturday.", name: "Sam", role: "Regular since 2021" },
        { quote: "They remembered my order after one visit.", name: "Priya", role: "Lives round the corner" },
      ],
      description: "The notes, in reading order.",
    },
    label: { type: "string", default: "What people say", description: "A name for the board, for screen readers." },
    tone: toneProp("plain", "nothing: the papers and pins are their own colours"),
  },
  example: {},
  live: false,
  client: false,
};
