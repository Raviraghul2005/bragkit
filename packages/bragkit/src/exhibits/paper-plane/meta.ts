import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "069",
  slug: "paper-plane",
  name: "Paper Plane",
  component: "PaperPlane",
  category: "status",
  useFor: ["Toasts and notifications", '"Message sent" confirmations', "Saved and published notices", "Errors that need a moment of attention"],
  summary: "A toast that flies in as a paper plane and unfolds into a note.",
  object: "A folded paper plane that opens out into a note, creases and all.",
  moment:
    "It glides in from the top left, lands, and unfolds into the note with the fold lines still in the paper. Dismissed, the note folds back into a plane and flies up and away.",
  how: "Render it where your toasts go, in a fixed corner of the page. It is a status message (or an alert with urgency assertive), so screen readers read it. The close button calls onClose; set open false to send it away from your own code; duration closes it by itself, and pointing at it or focusing it pauses that. With reduced motion it simply appears and goes.",
  props: {
    title: { type: "string", placeholder: "Message sent", description: "Bold, at the top." },
    message: { type: "string", default: "Your message is on its way.", description: "The note's text." },
    open: { type: "boolean", default: true, description: "Shown. False folds it up and flies it off." },
    duration: { type: "number", default: 0, min: 0, max: 10000, step: 500, description: "Close by itself after this many ms. 0 stays." },
    urgency: { type: "enum", options: ["polite", "assertive"], default: "polite", description: "How screen readers announce it." },
    tone: toneProp("plain", "the edge of the note"),
    onClose: { type: "function", shape: "() => void", description: "Called when it is dismissed or closes itself." },
    labels: labelsProp("Partial<PaperPlaneLabels>", { close: "Dismiss" }),
  },
  example: { title: "Message sent", message: "We'll reply within a day." },
  live: false,
  client: true,
};
