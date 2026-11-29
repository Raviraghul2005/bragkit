import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "001",
  slug: "now-playing",
  name: "Now Playing",
  component: "NowPlaying",
  category: "media",
  useFor: ["Personal sites", "Podcast pages", "Band and label sites"],
  summary: "The song you are listening to.",
  object: "A record sleeve with the vinyl sliding out.",
  moment: "The record slides further out and spins faster when you hover it.",
  how: "You pass the track and the artist as props, so it works with no account and no keys. The sleeve is drawn in CSS from the tone, or pass a cover image URL to print your own on it. Set paused to stop the record.",
  props: {
    variant: { type: "enum", options: ["full", "compact"], default: "full", description: "compact: one row, a small sleeve beside the song." },
    track: { type: "string", default: "Untitled", description: "The song title." },
    artist: { type: "string", default: "Unknown artist", description: "Who it is by." },
    progress: { type: "number", default: 0.4, min: 0, max: 1, step: 0.01, description: "How far through the track, 0 to 1." },
    paused: { type: "boolean", default: false, description: "Stops the record and the equaliser." },
    href: { type: "string", placeholder: "https://", description: "Makes the title a link." },
    caption: { type: "string", placeholder: "Now playing", description: "Small heading above the title." },
    cover: { type: "string", placeholder: "https://", description: "Image URL for the sleeve. Without it the sleeve is drawn from the tone." },
    tone: toneProp("lilac", "the sleeve"),
    labels: labelsProp("Partial<NowPlayingLabels>", {"side": "Side A", "speed": "33 RPM", "progress": "Track progress"}),
  },
  example: { track: "Baby", artist: "Justin Bieber", progress: 0.62 },
  live: false,
  client: false,
};
