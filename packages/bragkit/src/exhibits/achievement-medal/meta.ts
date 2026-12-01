import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "024",
  slug: "achievement-medal",
  name: "Achievement Medal",
  component: "AchievementMedal",
  category: "data",
  job: "Achievement badge",
  keywords: ["award", "unlocked", "medal", "gamification"],
  useFor: ["Achievement unlocked moments", "Milestones in a course", "Game rewards", "Thank-you screens"],
  summary: "A medal on a ribbon that spins when it is won.",
  object: "A struck brass medal hanging from a striped ribbon.",
  moment: "When it is unlocked, or comes into view already unlocked, the medal spins round twice on its ribbon, swings, and lands face up. Locked, it hangs still in dull pewter.",
  how: "Pass a title, a note and unlocked. Set unlocked to true at the moment it is earned and the spin plays there and then. The icon is one of twelve built-in drawings (the same set as the Badge Board). The ribbon takes your accent colour; the medal itself is brass, as medals are.",
  props: {
    title: { type: "string", default: "Seven-day streak", description: "What was earned." },
    note: { type: "string", placeholder: "Practise seven days in a row", description: "What it is for." },
    unlocked: { type: "boolean", default: true, description: "Earned. Turning it true spins the medal once." },
    icon: { type: "enum", options: ["star", "bolt", "flame", "leaf", "heart", "book", "check", "flag", "moon", "trophy", "rocket", "globe"], default: "flame", description: "Struck on the medal." },
    tone: toneProp("plain", "the ribbon"),
    labels: labelsProp("Partial<AchievementMedalLabels>", { locked: "Locked", unlocked: "Unlocked" }),
  },
  example: { title: "Seven-day streak", note: "Practised seven days in a row", icon: "flame", unlocked: true },
  live: false,
  client: true,
};
