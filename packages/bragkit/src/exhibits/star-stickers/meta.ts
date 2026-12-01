import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "094",
  slug: "star-stickers",
  name: "Star Stickers",
  component: "StarStickers",
  category: "forms",
  job: "Star rating",
  keywords: ["rating", "stars", "review", "score"],
  useFor: ["Star ratings and reviews", "Rating a product or a lesson", "Feedback after an order", "Difficulty or effort scores"],
  summary: "A star rating as a sheet of gold star stickers.",
  object: "A sheet of glossy backing paper with die-cut gold foil star stickers.",
  moment:
    "Choose a rating and the stars up to it peel off the backing one after another and stick down, each a little crooked. Choose fewer and the extra ones come off.",
  how: 'Real radio buttons in a labelled group, each named "3 of 5 stars", so arrow keys work and a form sends the number under name. Pass value to control it or defaultValue to start it; onChange gets the number. max sets how many stars, from 3 to 10. The ref reaches each radio button.',
  props: {
    value: { type: "number", min: 0, max: 10, step: 1, description: "Stars given." },
    defaultValue: { type: "number", default: 0, min: 0, max: 10, step: 1, description: "Stars at the start." },
    max: { type: "number", default: 5, min: 3, max: 10, step: 1, description: "How many stars." },
    name: { type: "string", placeholder: "rating", description: "The field name in a form." },
    disabled: { type: "boolean", default: false, description: "Can't be changed." },
    tone: toneProp("plain", "the foil"),
    onChange: { type: "function", shape: "(value: number) => void", description: "Called with the new number of stars." },
    labels: labelsProp("Partial<StarStickersLabels>", { label: "Rating", star: "{n} of {max} stars" }),
  },
  example: { defaultValue: 4 },
  live: false,
  client: true,
};
