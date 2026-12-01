import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "100",
  slug: "caution-barrier",
  name: "Caution Barrier",
  component: "CautionBarrier",
  category: "status",
  job: "Alert banner",
  keywords: ["alert", "warning", "notice", "banner"],
  useFor: ["Alert and warning banners", "Planned maintenance notices", "Service problems", "Important notes at the top of a form"],
  summary: "An alert banner as a striped boom barrier.",
  object: "A boom barrier on its post: a white board with hazard stripes at both ends.",
  moment: "It swings down from upright into place with a bounce. Dismissed, it lifts back up and away.",
  how: "A status message (or an alert with urgency assertive), so screen readers read it. With onClose a close button shows and the barrier lifts away; set open false to send it away from your own code. The stripes take the accent. With reduced motion it simply appears and goes.",
  props: {
    title: { type: "string", default: "Heads up", description: "Bold, on the board." },
    message: { type: "string", default: "Payments are slow right now. We're on it.", description: "The message." },
    open: { type: "boolean", default: true, description: "Shown. False lifts it away." },
    urgency: { type: "enum", options: ["polite", "assertive"], default: "polite", description: "How screen readers announce it." },
    tone: toneProp("plain", "the stripes"),
    onClose: { type: "function", shape: "() => void", description: "Shows a close button; called when it is pressed." },
    labels: labelsProp("Partial<CautionBarrierLabels>", { close: "Dismiss" }),
  },
  example: { title: "Scheduled maintenance", message: "Saturday 2–4am. Checkout will be paused." },
  live: false,
  client: true,
};
