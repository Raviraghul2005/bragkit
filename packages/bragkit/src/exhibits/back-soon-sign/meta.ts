import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "048",
  slug: "back-soon-sign",
  name: "Back Soon Sign",
  component: "BackSoonSign",
  category: "status",
  job: "Maintenance notice",
  keywords: ["downtime", "closed", "back soon"],
  useFor: ["Maintenance pages", "A shop that is closed for now", "Planned downtime", "Out-of-office pages"],
  summary: "A 'will return at' sign with a clock, for maintenance pages.",
  object: "A cardboard 'back soon' sign hanging on a string from a hook, with a printed clock and two cardboard hands.",
  moment: "When it comes into view the hands sweep round from twelve to the time you will be back. Point at it and it sways on its string.",
  how: 'Pass the return time as at ("14:30"); the hands point to it. atLabel changes how the time is printed and read ("2:30 pm"). The clock is a picture; screen readers hear the title and the time as text.',
  props: {
    title: { type: "string", default: "Back soon", description: "Across the top." },
    at: { type: "string", default: "14:30", description: "The return time. The hands point to it." },
    atLabel: { type: "string", placeholder: "2:30 pm", description: "The time as printed and read." },
    note: { type: "string", placeholder: "We are updating the shop.", description: "A line under the clock." },
    level: { type: "number", default: 2, min: 1, max: 6, step: 1, description: "The title's heading level." },
    tone: toneProp("plain", "the title band"),
    labels: labelsProp("Partial<BackSoonSignLabels>", { willReturn: "Will return at" }),
  },
  example: { at: "14:30", atLabel: "2:30 pm", note: "We are updating the shop." },
  live: false,
  client: true,
};
