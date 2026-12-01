import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "096",
  slug: "card-fan",
  name: "Card Fan",
  component: "CardFan",
  category: "ai",
  job: "Prompt suggestions",
  keywords: ["suggestions", "prompts", "starters", "ai"],
  useFor: ["Prompt suggestions in an AI app", "Starter questions in a chat", "Quick replies", "Picking a topic"],
  summary: "Prompt suggestions as a fanned hand of index cards.",
  object: "A hand of ruled index cards held in a fan, each with a suggestion written on it.",
  moment: "Point at a card and it rises out of the fan; pick it and it flies up out of the hand, then a fresh one is dealt back into its place.",
  how: "A labelled group of real buttons, one per suggestion, in reading order. onPick gets the suggestion's text: put it in your prompt box or send it. Two to five short suggestions fit the fan.",
  props: {
    suggestions: {
      type: "json",
      shape: "string[]",
      default: ["Plan a week of dinners", "Explain this error", "Write a kind reply", "Summarise this page"],
      description: "Two to five suggestions.",
    },
    tone: toneProp("plain", "the Try label"),
    onPick: { type: "function", shape: "(suggestion: string) => void", description: "Called with the picked suggestion." },
    labels: labelsProp("Partial<CardFanLabels>", { try: "Try", group: "Suggestions" }),
  },
  example: {},
  live: false,
  client: true,
};
