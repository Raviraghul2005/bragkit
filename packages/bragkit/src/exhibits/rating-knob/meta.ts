import { toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "046",
  slug: "rating-knob",
  name: "Rating Knob",
  component: "RatingKnob",
  category: "controls",
  useFor: ["Ratings after an order", "Feedback on an answer", "Satisfaction surveys", "A volume or strength setting"],
  summary: "A rating you give by turning a knob.",
  object: "An aluminium rotary knob with a knurled edge on a face plate with numbered steps.",
  moment: "Drag it round, tap a number or use the arrow keys: the knob turns and clicks into each step, the numbers light up to it and the word for that step changes.",
  how: "It is a slider for screen readers and keyboards (arrow keys, Home and End), with the word for each step as its spoken value. Pass the words in options, how many steps with max, and listen with onChange. It keeps its own value; pass value to set it.",
  props: {
    caption: { type: "string", default: "How was it?", description: "The question over the knob." },
    value: { type: "number", default: 4, min: 1, max: 10, step: 1, description: "The chosen step." },
    max: { type: "number", default: 5, min: 2, max: 10, step: 1, description: "How many steps." },
    options: { type: "json", shape: "string[]", default: ["Poor", "Fair", "Good", "Great", "Excellent"], description: "A word for each step." },
    tone: toneProp("plain", "the face plate"),
    onChange: { type: "function", shape: "(value: number) => void", description: "Called with the new step when it changes." },
  },
  example: { caption: "How was your order?", value: 4 },
  live: false,
  client: true,
};
