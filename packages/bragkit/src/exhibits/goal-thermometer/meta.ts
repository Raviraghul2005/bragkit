import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "061",
  slug: "goal-thermometer",
  name: "Goal Thermometer",
  component: "GoalThermometer",
  category: "data",
  job: "Fundraising goal",
  keywords: ["donation", "raised", "goal", "progress"],
  useFor: ["Fundraising and donations", "Crowdfunding pages", "Sales targets", "Sign-up goals"],
  summary: "The fundraising thermometer, rising to the amount raised.",
  object: "A big glass thermometer painted on a board, with the amounts marked up its side.",
  moment: "When it comes into view the red line climbs up the glass from the bulb and settles at the amount raised.",
  how: "Pass the amount so far and the goal. The scale is marked at quarters, with the goal at the top. Amounts get the currency in front; pass format for your own currency rules. It is a meter for screen readers, read as '$6,200 of $10,000'.",
  props: {
    title: { type: "string", default: "New roof", description: "What it is for, at the top of the board." },
    value: { type: "number", default: 6200, min: 0, max: 20000, step: 100, description: "How much so far." },
    goal: { type: "number", default: 10000, min: 100, max: 20000, step: 100, description: "The target." },
    currency: { type: "string", default: "$", description: "Put before every amount." },
    tone: toneProp("plain", "the board"),
    format: { type: "function", shape: "(amount: number) => string", description: "Turns an amount into text." },
    labels: labelsProp("Partial<GoalThermometerLabels>", { raised: "{value} of {goal}", goal: "Goal" }),
  },
  example: { title: "New roof", value: 6200, goal: 10000 },
  live: false,
  client: true,
};
