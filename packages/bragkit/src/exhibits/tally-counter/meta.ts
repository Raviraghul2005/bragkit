import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "058",
  slug: "tally-counter",
  name: "Tally Counter",
  component: "TallyCounter",
  category: "controls",
  useFor: ["Counting people at a door", "Reps and sets", "Votes and likes", "A counter on a landing page"],
  summary: "A hand-held clicker that counts one press at a time.",
  object: "A round chrome hand tally counter with a plunger, digit wheels and a reset knob.",
  moment: "Press the plunger: it clicks down and the wheels roll on by one. The knob on the side turns once and sends them back to zero.",
  how: "It keeps its own count, and onChange tells you each new number so you can save it or send it somewhere. Pass value to set the number yourself. The wheels go back to 0 after the highest number they can show (9999 with four).",
  props: {
    value: { type: "number", default: 0, min: 0, max: 9999, step: 1, description: "The number on the wheels." },
    label: { type: "string", default: "people", description: "What is being counted, printed under the counter." },
    digits: { type: "number", default: 4, min: 1, max: 6, step: 1, description: "How many wheels." },
    noReset: { type: "boolean", default: false, description: "Hide the reset knob." },
    tone: toneProp("plain", "the case (plain is chrome)"),
    onChange: { type: "function", shape: "(value: number) => void", description: "Called with the new number after a press or a reset." },
    labels: labelsProp("Partial<TallyCounterLabels>", { add: "Count one more", reset: "Reset to zero", status: "{value} {label}" }),
  },
  example: { value: 128, label: "at the door" },
  live: false,
  client: true,
};
