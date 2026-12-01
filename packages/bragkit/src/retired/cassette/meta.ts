import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "053",
  slug: "cassette",
  name: "Cassette",
  component: "Cassette",
  category: "media",
  useFor: ["Play buttons for a podcast or mix", "Playlists", "Audio guides", "Voice notes"],
  summary: "A cassette tape that plays when pressed.",
  object: "A cassette tape with a paper label and a window onto its two reels.",
  moment: "Press it and the reels start to turn. The tape sits on the left reel at the start and winds onto the right one as the progress grows.",
  how: "It is a play and pause button: aria-pressed tells screen readers which. It plays nothing itself. Connect onToggle to your own audio element and feed progress back from it (currentTime / duration), so the tape moves as the sound plays.",
  props: {
    title: { type: "string", default: "Summer mix", description: "Written on the label." },
    note: { type: "string", placeholder: "Episode 12", description: "A second line on the label." },
    side: { type: "string", default: "A", description: "The side, in the box on the label." },
    progress: { type: "number", default: 0.35, min: 0, max: 1, step: 0.01, description: "How far through, from 0 to 1." },
    playing: { type: "boolean", default: false, description: "The reels turn." },
    time: { type: "string", placeholder: "12:40 / 45:00", description: "Shown under the cassette." },
    tone: toneProp("plain", "the shell"),
    onToggle: { type: "function", shape: "(playing: boolean) => void", description: "Called with the new state when it is pressed." },
    labels: labelsProp("Partial<CassetteLabels>", { play: "Play {title}", pause: "Pause {title}", playing: "Playing", paused: "Paused" }),
  },
  example: { title: "Summer mix", note: "Twelve songs for the drive", progress: 0.35, time: "15:45 / 45:00" },
  live: false,
  client: true,
};
