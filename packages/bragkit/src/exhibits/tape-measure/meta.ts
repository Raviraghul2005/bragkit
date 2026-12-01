import { toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "078",
  slug: "tape-measure",
  name: "Tape Measure",
  component: "TapeMeasure",
  category: "status",
  job: "Progress bar",
  keywords: ["progress", "loading bar", "upload progress"],
  useFor: ["Upload and download progress", "Steps done in a setup", "Profile or course completion", "Any progress bar"],
  summary: "A progress bar as a steel tape measure.",
  object: "A tape measure: a rounded case with a rubber band and a lock button, and the steel tape with its scale and hook.",
  moment:
    "The tape runs out of the case to the value with a little spring, the scale printed along it; when it reaches the end the lock clicks down and turns red.",
  how: 'A progressbar for screen readers, with the label as its name and the formatted value as its spoken text. Pass value and max; it moves smoothly whenever the value changes. format changes how the value is written ("3 of 5"). The numbers on the tape stay fixed while it runs out, like a real scale.',
  props: {
    label: { type: "string", default: "Progress", description: "What is measured." },
    value: { type: "number", default: 64, min: 0, max: 100, step: 1, description: "How far along." },
    max: { type: "number", default: 100, min: 1, max: 1000, step: 1, description: "The end of the tape." },
    tone: toneProp("plain", "the case"),
    format: { type: "function", shape: "(value: number, max: number) => string", description: "How the value is written. Default: a percentage." },
  },
  example: { label: "Uploading photos", value: 64 },
  live: false,
  client: true,
};
