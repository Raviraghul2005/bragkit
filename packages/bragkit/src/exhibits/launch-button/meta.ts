import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "068",
  slug: "launch-button",
  name: "Launch Button",
  component: "LaunchButton",
  category: "landing",
  job: "Call to action button",
  keywords: ["cta", "deploy", "launch", "button"],
  useFor: ["The main call to action on a landing page", "Deploy and publish buttons", "Confirming a big action", "Launch day pages"],
  summary: "A big button under a flip-up safety cover.",
  object: "A big round button in a black well on a steel plate framed in hazard stripes, under a hinged clear safety cover.",
  moment: "Lift the cover and it swings up and back on its hinge; press the button and it sinks and lights up with a glow.",
  how: "Two real buttons: the cover (it says whether it is up) and the launch button, which cannot be pressed or reached with Tab while the cover is down. onLaunch is called on the press; with href it goes there after the button lights. Set cover false for a single press. The ref reaches the launch button.",
  props: {
    label: { type: "string", default: "Launch", description: "On the plate, and the button's name." },
    href: { type: "string", placeholder: "/signup", description: "Go here after the press." },
    cover: { type: "boolean", default: true, description: "There is a safety cover to lift first." },
    disabled: { type: "boolean", default: false, description: "Can't be pressed." },
    tone: toneProp("plain", "the button"),
    onLaunch: { type: "function", shape: "() => void", description: "Called when the button is pressed." },
    labels: labelsProp("Partial<LaunchButtonLabels>", { lift: "Lift the safety cover", lower: "Close the safety cover", launched: "Launched" }),
  },
  example: { label: "Deploy" },
  live: false,
  client: true,
};
