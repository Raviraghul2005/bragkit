import { finishProp, labelsProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "069",
  slug: "paper-plane",
  name: "Paper Plane",
  component: "PaperPlane",
  category: "status",
  job: "Toast",
  keywords: ["notification", "snackbar", "alert", "message", "toast"],
  useFor: ["Toasts and notifications", '"Message sent" confirmations', "Saved and published notices", "Errors that need a moment of attention"],
  avoidFor: ["Errors that block the page (use Caution Barrier or Circuit Breaker)", "Messages the visitor must keep (put them on the page)"],
  summary: "A toast: icon, message, an optional action and a close button; it arrives as a paper plane.",
  object: "A folded paper plane that opens out into a note, creases and all.",
  moment:
    "It glides in from the top left, lands, and unfolds into the note with the fold lines still in the paper. Dismissed, the note folds back into a plane and flies up and away.",
  how: "Render it while it should show; position puts it in a corner of the window (inline leaves it where you put it). It is a status message (an alert for errors), so screen readers read it, and it never takes focus. It closes itself after duration (5 seconds), pausing while pointed at or focused; a toast with an action or an error stays until closed. The close button calls onClose; set open false to send it away. With reduced motion it simply appears and goes.",
  props: {
    title: { type: "string", placeholder: "Message sent", description: "Bold, at the top." },
    message: { type: "string", default: "Your message is on its way.", description: "The note's text." },
    open: { type: "boolean", default: true, description: "Shown. False folds it up and flies it off." },
    kind: { type: "enum", options: ["info", "success", "warning", "error"], default: "success", description: "Sets the icon. Errors are read at once and stay until closed." },
    action: { type: "json", shape: "{ label: string; onClick?: () => void; href?: string }", description: "A button on the toast, such as Undo. A toast with an action stays until closed." },
    position: { type: "enum", options: ["inline", "top-left", "top-center", "top-right", "bottom-left", "bottom-center", "bottom-right"], default: "inline", description: "inline sits where you put it; the others fix it to that corner of the window." },
    duration: { type: "number", default: 5000, min: 0, max: 10000, step: 500, description: "Close by itself after this many ms (paused while pointed at or focused). 0 stays." },
    urgency: { type: "enum", options: ["polite", "assertive"], description: "How screen readers announce it. Default: assertive for errors." },
    finish: finishProp("cream writing paper with the folds pressed in, a painted edge, and a bigger plane."),
    onClose: { type: "function", shape: "() => void", description: "Called when it is dismissed or closes itself." },
    labels: labelsProp("Partial<PaperPlaneLabels>", { close: "Dismiss" }),
  },
  example: { title: "Message sent", message: "We'll reply within a day.", action: { label: "View message", href: "#" } },
  live: false,
  client: true,
};
