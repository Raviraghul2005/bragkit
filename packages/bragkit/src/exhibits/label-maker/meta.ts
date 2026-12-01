import { toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "087",
  slug: "label-maker",
  name: "Label Maker",
  component: "LabelMaker",
  category: "landing",
  job: "Feature list",
  keywords: ["features", "benefits", "list"],
  useFor: ["Feature lists on a landing page", '"What\'s included" on a plan', "Tags on a project or a product", "Short lists of reasons"],
  summary: "A feature list on embossed label tape.",
  object: "Strips of glossy embossed label tape with raised white letters, cut at an angle and stuck on a little crooked.",
  moment:
    "When the list comes into view each label punches in, letter by letter, as if it had just come out of the label maker, and its line of text fades in beside it.",
  how: "A plain list: each item has a short label for the tape and a note in normal text. Long labels end in an ellipsis on the tape, so keep them to a few words. The letters are real text, read by screen readers as written.",
  props: {
    items: {
      type: "json",
      shape: "{ label: string; note?: string }[]",
      default: [
        { label: "One import each", note: "Your site only loads what you use." },
        { label: "Real inputs", note: "Forms, keyboards and screen readers just work." },
        { label: "Your colours", note: "Set one accent and every object follows." },
      ],
      description: "The features, top to bottom.",
    },
    tone: toneProp("plain", "the tape"),
  },
  example: {},
  live: false,
  client: true,
};
