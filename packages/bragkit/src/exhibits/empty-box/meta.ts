import { toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "052",
  slug: "empty-box",
  name: "Empty Box",
  component: "EmptyBox",
  category: "status",
  job: "Empty state",
  keywords: ["empty", "no results", "nothing yet"],
  useFor: ["Empty lists and inboxes", "No search results", "A cart with nothing in it", "First-run screens"],
  summary: "An empty state: an open cardboard box.",
  object: "An open cardboard box with its four flaps folded back and a strip of tape down the front.",
  moment: "Point at it and the flaps lift a little on their folds, then settle back when you move away.",
  how: "Pass a title, a note that says what to do, and one action (a link or a button). The title is a heading, level 2 by default. It is plain HTML, SVG and CSS and renders on the server.",
  props: {
    title: { type: "string", default: "Nothing here yet", description: "The heading." },
    note: { type: "string", placeholder: "Your orders will show here.", description: "A line under it." },
    action: { type: "json", shape: "{ label: string; href?: string; onClick?: () => void }", description: "One button or link." },
    level: { type: "number", default: 2, min: 1, max: 6, step: 1, description: "The title's heading level." },
    tone: toneProp("plain", "the box (plain is cardboard)"),
  },
  example: { title: "No orders yet", note: "When you buy something, it will show up here.", action: { label: "Start shopping", href: "#" }, level: 3 },
  live: false,
  client: false,
};
