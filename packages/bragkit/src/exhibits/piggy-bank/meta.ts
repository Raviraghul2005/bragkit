import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "036",
  slug: "piggy-bank",
  name: "Piggy Bank",
  component: "PiggyBank",
  category: "shop",
  job: "Savings goal",
  keywords: ["savings", "money", "goal", "deposit"],
  useFor: ["Savings goals in a money app", "Tip jars and donations", "Rewards and points balances", "Kids' and family apps"],
  summary: "A piggy bank that fills toward a savings goal.",
  object: "A glazed ceramic piggy bank with a coin slot on its back.",
  moment: "Add money: a gold coin spins to its edge over the slot and drops in, and the pig bounces on its legs.",
  how: "Pass saved and goal. The button adds step and calls onDeposit with the amount and the new total; set step to 0 to hide it. A higher saved value from your own data drops a coin too. The amount is a meter for screen readers.",
  props: {
    label: { type: "string", placeholder: "New bike", description: "What the money is for." },
    saved: { type: "number", default: 86, min: 0, max: 1000, step: 1, description: "How much is saved." },
    goal: { type: "number", default: 200, min: 1, max: 1000, step: 1, description: "The goal." },
    currency: { type: "string", default: "$", description: "Written before amounts." },
    step: { type: "number", default: 5, min: 0, max: 100, step: 1, description: "How much one press adds. 0 hides the button." },
    tone: toneProp("plain", "the pig"),
    onDeposit: { type: "function", shape: "(amount: number, total: number) => void", description: "Called after a press." },
    labels: labelsProp("Partial<PiggyBankLabels>", { add: "Add {amount}", progress: "{saved} of {goal}", reached: "Goal reached" }),
  },
  example: { label: "New bike", saved: 120, goal: 400, currency: "£", step: 10 },
  live: false,
  client: true,
};
