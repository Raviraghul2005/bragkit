import { toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "060",
  slug: "balance-scale",
  name: "Balance Scale",
  component: "BalanceScale",
  category: "data",
  job: "Comparison",
  keywords: ["before after", "compare", "vs"],
  useFor: ["Us compared with them", "Before and after", "Two plans side by side", "Votes for and against"],
  summary: "A balance that tips toward the bigger of two numbers.",
  object: "A steel balance scale with a beam on a post and two hanging pans holding weights.",
  moment: "When it comes into view the beam starts level, then tips toward the heavier side with a little swing and settles. Change a value and it tips again.",
  how: "Pass left and right, each with a label and a value; display changes how the value is written. The beam's angle is the share of the difference, up to maxTilt degrees. The heavier side's weights and figure take the accent. The figures are a description list for screen readers.",
  props: {
    title: { type: "string", placeholder: "Page load time", description: "Over the scale." },
    left: { type: "json", shape: "{ label: string; value: number; display?: string }", default: { label: "Others", value: 38 }, description: "The left pan." },
    right: { type: "json", shape: "{ label: string; value: number; display?: string }", default: { label: "Us", value: 62 }, description: "The right pan." },
    maxTilt: { type: "number", default: 14, min: 4, max: 30, step: 1, description: "The steepest the beam tips, in degrees." },
    tone: toneProp("plain", "the heavier side"),
  },
  example: { title: "Time saved per week", left: { label: "By hand", value: 2, display: "2 h" }, right: { label: "With us", value: 9, display: "9 h" } },
  live: false,
  client: true,
};
