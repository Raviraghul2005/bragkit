import { finishProp, labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "099",
  slug: "index-cards",
  name: "Index Cards",
  component: "IndexCards",
  category: "status",
  job: "Skeleton loading",
  keywords: ["skeleton", "placeholder", "loading"],
  useFor: ["Skeleton loading states", "Lists of posts or products while they load", "Search results on their way", "Dashboard cards"],
  avoidFor: ["Loading shorter than half a second (show nothing)", "A single spinner spot (use Hourglass)"],
  summary: "A loading skeleton: grey blocks in the shape of the cards to come, then the cards.",
  object: "Ruled index cards with a red top line, blank but for pencil lines where the words will go.",
  moment: "While it loads, soft light sweeps along the pencil lines. When the data arrives, the words are written in from the left, card after card.",
  how: "Set loading while you fetch: the cards are blank, marked busy, and screen readers hear Loading once. Pass cards with a title and text; when loading turns false they are written in. count sets how many blank cards to show. With reduced motion the light stands still and the words simply appear.",
  props: {
    lines: { type: "number", default: 2, min: 0, max: 8, step: 1, description: "Text lines on each blank card." },
    media: { type: "boolean", default: false, description: "A picture block at the top of each blank card." },
    finish: finishProp("ruled index cards, with pencil lines where the words will go."),
    loading: { type: "boolean", default: false, description: "Still loading: blank cards." },
    count: { type: "number", min: 1, max: 12, step: 1, description: "How many blank cards while loading." },
    cards: {
      type: "json",
      shape: "{ title: string; text?: ReactNode }[]",
      default: [
        { title: "Getting started", text: "Install the package and import the styles once." },
        { title: "Theming", text: "Set one accent colour and every object follows." },
      ],
      description: "The cards once loaded.",
    },
    tone: toneProp("plain", "the top line"),
    labels: labelsProp("Partial<IndexCardsLabels>", { loading: "Loading" }),
  },
  example: { loading: true, count: 2 },
  live: false,
  client: true,
};
