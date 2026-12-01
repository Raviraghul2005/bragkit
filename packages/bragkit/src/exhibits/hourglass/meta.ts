import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "089",
  slug: "hourglass",
  name: "Hourglass",
  component: "Hourglass",
  category: "status",
  job: "Loading indicator",
  keywords: ["spinner", "loading", "wait"],
  useFor: ["Loading spinners", "Waiting for an export or a report", "Timers and countdowns in a game", "Progress of a long job"],
  summary: "A loading indicator as an hourglass that turns over.",
  object: "An hourglass of clear glass in a turned wooden frame, with sand in the accent colour.",
  moment: "The sand runs down through the neck and piles up below; when the top is empty the whole glass turns over and it starts again.",
  how: "Without progress it is a status message that says Loading and runs until you remove it; duration sets one run. With progress (0 to 1) it is a progress bar and the sand shows how far along it is, without turning. A server component: no script. With reduced motion it stands still, half run.",
  props: {
    progress: { type: "number", min: 0, max: 1, step: 0.05, description: "How far along. Leave it out to loop." },
    duration: { type: "number", default: 3, min: 1, max: 10, step: 0.5, description: "One run of sand, in seconds." },
    caption: { type: "boolean", default: false, description: "Show the loading word under the glass." },
    tone: toneProp("plain", "the sand"),
    labels: labelsProp("Partial<HourglassLabels>", { loading: "Loading" }),
  },
  example: { caption: true },
  live: false,
  client: false,
};
