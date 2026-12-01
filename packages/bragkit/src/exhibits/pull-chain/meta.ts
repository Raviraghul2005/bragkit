import { toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "062",
  slug: "pull-chain",
  name: "Pull Chain",
  component: "PullChain",
  category: "controls",
  job: "Dark mode toggle",
  keywords: ["theme", "dark mode", "light mode", "toggle"],
  useFor: ["Dark mode switch", "Any on / off setting", "Smart-home and IoT dashboards", "A light that wakes a page up"],
  summary: "A lamp with a pull chain: a dark mode switch you pull.",
  object: "A pendant lamp with an enamel shade and a bulb, and a beaded pull chain with a wooden knob.",
  moment:
    "Pull the chain down and let go (or just click it): it stretches, snaps back up on its spring, the lamp swings a little and the bulb clicks off, or flickers on.",
  how: "It is a real checkbox with the switch role, so Space and Enter work, screen readers hear it as a switch, and a form sends value under name when it is lit. Drag the knob past a short distance to switch; a shorter drag springs back. It does not change your page by itself: switch your theme in onChange, which gets true for lit. Pass checked to control it; the ref reaches the checkbox.",
  props: {
    label: { type: "string", default: "Light", description: "The switch's name for screen readers." },
    checked: { type: "boolean", description: "Lit. Leave it out to let the lamp keep its own state." },
    defaultChecked: { type: "boolean", default: true, description: "Lit at the start." },
    name: { type: "string", placeholder: "light", description: "The field name in a form." },
    disabled: { type: "boolean", default: false, description: "Can't be pulled." },
    tone: toneProp("plain", "the shade"),
    onChange: { type: "function", shape: "(on: boolean) => void", description: "Called after a pull. true is lit (light mode)." },
  },
  example: { label: "Light" },
  live: false,
  client: true,
};
