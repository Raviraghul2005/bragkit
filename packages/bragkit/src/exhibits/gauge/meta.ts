import { type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "057",
  slug: "gauge",
  name: "Gauge",
  component: "Gauge",
  category: "data",
  job: "Gauge",
  keywords: ["meter", "dial", "speed", "level"],
  useFor: ["Dashboard figures", "Uptime and speed", "Scores and ratings", "Budgets and limits"],
  summary: "An analogue dial with a needle that swings to the value.",
  object: "A round dial gauge with a steel bezel, a printed scale and a needle.",
  moment: "The needle swings from the start of the scale to the value, overshoots a little and settles. Change the value and it springs to the new one.",
  how: "Pass value, and min and max for the scale. mark colours the end of the scale from that number on, for a limit or a goal. It is a meter for screen readers, with the readout as its text. format turns the number into your own text for the readout.",
  props: {
    value: { type: "number", default: 72, min: 0, max: 100, step: 1, description: "Where the needle points." },
    min: { type: "number", default: 0, min: -1000, max: 1000, step: 1, description: "The start of the scale." },
    max: { type: "number", default: 100, min: 1, max: 10000, step: 1, description: "The end of the scale." },
    label: { type: "string", default: "Uptime", description: "What is measured, printed on the face." },
    unit: { type: "string", default: "%", description: "After the number in the readout." },
    steps: { type: "number", default: 5, min: 1, max: 12, step: 1, description: "How many numbered steps on the scale." },
    mark: { type: "number", min: 0, max: 100, step: 1, description: "From here to the end, the scale is marked in the accent colour." },
    format: { type: "function", shape: "(value: number) => string", description: "Turns the readout number into text." },
  },
  example: { value: 72, label: "Load", unit: "%", mark: 85 },
  live: false,
  client: true,
};
