import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "054",
  slug: "record-player",
  name: "Record Player",
  component: "RecordPlayer",
  category: "media",
  job: "Audio player",
  keywords: ["music", "play", "pause", "audio", "podcast"],
  useFor: ["Music players", "Album and release pages", "Radio and DJ sites", "A sound on/off switch"],
  summary: "A turntable that starts when you press its button.",
  object: "A record player with a platter, a record and a tonearm.",
  moment: "Press start: the tonearm swings over and lowers onto the record, the platter spins and the lamp lights. The arm sits further in as the progress grows.",
  how: "The start button is a play and pause button (aria-pressed). It plays nothing itself: connect onToggle to your own audio and feed progress back, and the arm moves in across the record. cover puts your own image on the record's centre label.",
  props: {
    title: { type: "string", default: "Late Night", description: "Printed on the record's label and under the player." },
    artist: { type: "string", placeholder: "The Quiet Hours", description: "Under the title." },
    cover: { type: "string", placeholder: "https://", description: "An image for the record's centre label." },
    progress: { type: "number", default: 0.25, min: 0, max: 1, step: 0.01, description: "How far through, from 0 to 1." },
    playing: { type: "boolean", default: false, description: "The platter spins and the arm is on the record." },
    tone: toneProp("plain", "the plinth"),
    onToggle: { type: "function", shape: "(playing: boolean) => void", description: "Called with the new state when start is pressed." },
    labels: labelsProp("Partial<RecordPlayerLabels>", { play: "Play {title}", pause: "Stop {title}", speed: "33" }),
  },
  example: { title: "Late Night", artist: "The Quiet Hours", progress: 0.3 },
  live: false,
  client: true,
};
