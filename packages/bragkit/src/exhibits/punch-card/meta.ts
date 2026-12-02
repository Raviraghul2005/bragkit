import { labelsProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "022",
  slug: "punch-card",
  name: "Punch Card",
  component: "PunchCard",
  category: "shop",
  job: "Loyalty card",
  keywords: ["rewards", "stamps", "points"],
  useFor: ["Loyalty cards", "Habit trackers", "Course progress", "Stamp rallies"],
  summary: "A paper punch card that fills up one hole at a time.",
  object: "A paper loyalty card with a row of holes to punch.",
  moment: "Press the next hole and it is punched: the paper dot pops out of the card and falls away.",
  how: "Pass how many holes there are and how many are punched. The card keeps its own count, and onChange tells you each new one so you can save it. The last hole is the reward. Set readOnly to show progress you count somewhere else.",
  props: {
    title: { type: "string", default: "Ten coffees", description: "What the card is for." },
    reward: { type: "string", default: "The tenth one is on us", description: "What the last hole earns." },
    total: { type: "number", default: 10, min: 3, max: 20, step: 1, description: "How many holes." },
    value: { type: "number", default: 0, min: 0, max: 20, step: 1, description: "How many are punched." },
    readOnly: { type: "boolean", default: false, description: "Show the holes without letting visitors punch them." },
    onChange: { type: "function", shape: "(value: number) => void", description: "Called with the new count after a punch." },
    onComplete: { type: "function", shape: "() => void", description: "Called once when the last hole is punched." },
    labels: labelsProp("Partial<PunchCardLabels>", { caption: "Loyalty card", punch: "Punch hole {n} of {total}", status: "{value} of {total} punched", done: "Reward ready" }),
  },
  example: { title: "Ten coffees", reward: "The tenth one is on us", total: 10, value: 6 },
  live: false,
  client: true,
};
