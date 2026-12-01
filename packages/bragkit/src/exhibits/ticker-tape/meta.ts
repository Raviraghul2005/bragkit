import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "081",
  slug: "ticker-tape",
  name: "Ticker Tape",
  component: "TickerTape",
  category: "ai",
  job: "Thinking indicator",
  keywords: ["ai thinking", "loading", "working"],
  useFor: ['"Thinking" while an AI answers', "Long jobs that report what they are doing", "Loading states with a status line", "Live feeds that pause"],
  summary: "A thinking indicator as a stock ticker feeding out tape.",
  object: "An old stock ticker: a glass dome over a spinning type wheel on a painted base, with a paper tape coming out of it.",
  moment:
    "While it waits the type wheel spins under the glass and the tape feeds out to the right, with what it is doing printed on it. When it stops, the tape stops.",
  how: 'Set active while you wait and status to what is happening ("Reading your file"); the tape prints it. It is a status message, so screen readers hear the status, then Done. With reduced motion the tape stands still and the words still change.',
  props: {
    active: { type: "boolean", default: true, description: "Running: the tape feeds out." },
    status: { type: "string", placeholder: "Reading your file", description: "What it is doing now, printed on the tape." },
    tone: toneProp("plain", "the base"),
    labels: labelsProp("Partial<TickerTapeLabels>", { thinking: "Thinking", done: "Done" }),
  },
  example: { active: true, status: "Reading your file" },
  live: false,
  client: false,
};
