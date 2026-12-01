import { finishProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "095",
  slug: "cork-board",
  name: "Cork Board",
  component: "CorkBoard",
  category: "landing",
  job: "Testimonials",
  keywords: ["reviews", "quotes", "social proof", "testimonials"],
  useFor: ["Testimonials on a landing page", "Reviews and quotes", "Notes from a team or a class", "Ideas on a project page"],
  avoidFor: ["Reviews with long text and replies (use a review list)", "Made-up quotes"],
  summary: "Testimonials: the quote, a photo or initials, name, role and company, and an optional star rating.",
  object: "A cork board. In the subtle finish each card hangs from a coloured push pin and lifts off it when pointed at; in full the cards are coloured papers pinned a little crooked to a framed cork board.",
  moment: "Point at a card: it lifts off its pin toward you, and the pin rises with it.",
  how: "A named section with a list of figures: each quote is a blockquote with its author in the figcaption, so screen readers read who said what; stars are read as \"5 out of 5\". Without an avatar the card shows initials. href makes the name a link to the source. layout single shows the first quote large. A server component: no script. Use real quotes only; the demo's are made up, about an invented bakery.",
  props: {
    notes: {
      type: "json",
      shape: "{ quote: string; name: string; role?: string; company?: string; avatar?: string; rating?: number; href?: string }[]",
      default: [
        { quote: "The sourdough is worth the queue. Every single Saturday.", name: "Sam Okafor", role: "Regular since 2021", rating: 5 },
        { quote: "They remembered my order after one visit. Small thing, made my week.", name: "Priya Shah", role: "Lives round the corner", rating: 5 },
        { quote: "Best cardamom bun I have had outside Stockholm.", name: "Tom Lindqvist", role: "Visiting", rating: 4 },
      ],
      description: "The testimonials, in reading order.",
    },
    label: { type: "string", default: "What people say", description: "A name for the board, for screen readers." },
    layout: { type: "enum", options: ["grid", "single"], default: "grid", description: "grid: as many columns as fit. single: the first quote, large." },
    level: { type: "number", min: 2, max: 6, step: 1, description: "Make each name a heading at this level. Default: not headings." },
    finish: finishProp("coloured papers pinned a little crooked to a framed cork board."),
    tone: toneProp("plain", "the initials' circle"),
  },
  example: {},
  live: false,
  client: false,
};
