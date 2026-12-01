import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "047",
  slug: "walkie-talkie",
  name: "Walkie-Talkie",
  component: "WalkieTalkie",
  category: "ai",
  job: "Push to talk",
  keywords: ["voice", "microphone", "record", "ai"],
  useFor: ["Push to talk in a voice assistant", "Voice notes in a chat", "Hold-to-record buttons", "Team radio in a game"],
  summary: "A push-to-talk key for voice input.",
  object: "A graphite walkie-talkie with an antenna, a channel screen, a speaker grille and a big push-to-talk key.",
  moment: "Press and hold: the key sinks, the red lamp lights, the grille pulses and radio waves leave the antenna. Let go and it all stops.",
  how: "It records nothing itself: start your recording in onPressStart and stop it in onPressEnd. Mouse, touch, Space and Enter all hold the key; it lets go if the pointer is lost or the window loses focus, so it never sticks. Pass active to drive it from your own state. The ref reaches the key.",
  props: {
    channel: { type: "string", default: "CH 07", description: "On the little screen." },
    active: { type: "boolean", description: "Held down, from your own state." },
    disabled: { type: "boolean", default: false, description: "Can't be pressed." },
    tone: toneProp("plain", "the key"),
    onPressStart: { type: "function", shape: "() => void", description: "Called when the key goes down." },
    onPressEnd: { type: "function", shape: "() => void", description: "Called when the key comes up." },
    labels: labelsProp("Partial<WalkieTalkieLabels>", { hold: "Hold to talk", ready: "Ready", talking: "Talking" }),
  },
  example: { channel: "CH 07" },
  live: false,
  client: true,
};
