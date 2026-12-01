import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "025",
  slug: "progress-jar",
  name: "Progress Jar",
  component: "ProgressJar",
  category: "data",
  job: "Progress to a goal",
  keywords: ["progress", "goal", "count"],
  useFor: ["Lessons or tasks done", "Savings toward a goal", "Fundraising for a small cause", "Habit counts"],
  summary: "A glass jar filling with marbles toward a goal.",
  object: "A screw-top glass jar with marbles inside and a paper label on the front.",
  moment: "When it comes into view the marbles drop in one after another and settle. When the value goes up, only the new marbles drop, with a little bounce.",
  how: "Pass value and goal. One marble stands for one unit up to 36; bigger goals are shown in proportion. It is a meter for screen readers ('18 of 30'). The marbles take your accent colour in three shades.",
  props: {
    value: { type: "number", default: 18, min: 0, max: 100, step: 1, description: "How many so far." },
    goal: { type: "number", default: 30, min: 1, max: 100, step: 1, description: "How many make a full jar." },
    label: { type: "string", default: "Lessons", description: "What is being collected, on the jar's label." },
    tone: toneProp("plain", "the marbles"),
    labels: labelsProp("Partial<ProgressJarLabels>", { count: "{value} of {goal}" }),
  },
  example: { value: 18, goal: 30, label: "Lessons" },
  live: false,
  client: true,
};
