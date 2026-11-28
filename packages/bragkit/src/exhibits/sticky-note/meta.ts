import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "043",
  slug: "sticky-note",
  name: "Sticky Note",
  component: "StickyNote",
  category: "messages",
  useFor: ["Toasts after saving", "Tips and reminders", "Notes left for a team", "Cookie and update notices"],
  summary: "A toast that sticks onto the page like a note.",
  object: "A square sticky note, stuck on slightly crooked.",
  moment: "It slaps onto the page when it appears, flattening as its shadow tightens. Close it and it peels off from one corner.",
  how: "Render it when you have something to say and remove it, or set open to false, when you are done; it peels off before it goes. onClose is called after the close button has peeled it off. It is a status message for screen readers (an alert with urgency set to assertive). Position it yourself, for example fixed in a corner.",
  props: {
    title: { type: "string", placeholder: "Saved", description: "A short first line." },
    message: { type: "string", default: "Saved. You can close this tab.", description: "The message: text or your own elements." },
    action: { type: "json", shape: "{ label: string; href?: string; onClick?: () => void }", description: "One button or link on the note." },
    open: { type: "boolean", default: true, description: "Shows the note. Turning it false peels it off." },
    persistent: { type: "boolean", default: false, description: "Hide the close button." },
    tilt: { type: "number", default: -1.5, min: -6, max: 6, step: 0.5, description: "Tilt in degrees." },
    urgency: { type: "enum", options: ["polite", "assertive"], default: "polite", description: "How screen readers announce it." },
    tone: toneProp("plain", "the paper (plain is sticky-note yellow)"),
    onClose: { type: "function", shape: "() => void", description: "Called after the close button has peeled it off." },
    labels: labelsProp("Partial<StickyNoteLabels>", { close: "Dismiss" }),
  },
  example: { title: "Saved", message: "Your changes are live. It can take a minute to show everywhere.", action: { label: "View the page", href: "#" } },
  live: false,
  client: true,
};
