import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "044",
  slug: "envelope",
  name: "Envelope",
  component: "Envelope",
  category: "forms",
  job: "Send button",
  keywords: ["send", "submit", "contact form"],
  useFor: ["Contact form send buttons", "Newsletter sign-ups", "Invite and share buttons", "Feedback forms"],
  summary: "A send button that seals itself like a letter.",
  object: "A paper envelope with the letter half out and the flap open.",
  moment: "Press it: the letter slides down into the envelope, the flap folds shut over it and a postmark is stamped on.",
  how: "It is a real button, of type submit by default, so it sends the form it sits in. Left alone it seals itself when pressed; pass sent to control it yourself, for example to seal it only once your request has worked. onSend is called on every press while it is open.",
  props: {
    label: { type: "string", default: "Send message", description: "On the letter before sending." },
    sentLabel: { type: "string", default: "Sent", description: "In the postmark after sending." },
    sent: { type: "boolean", description: "Shows it sealed. Leave it out and it seals itself when pressed." },
    type: { type: "enum", options: ["submit", "button"], default: "submit", description: "The button type." },
    disabled: { type: "boolean", default: false, description: "Cannot be pressed." },
    tone: toneProp("plain", "the envelope"),
    onSend: { type: "function", shape: "() => void", description: "Called when it is pressed." },
    labels: labelsProp("Partial<EnvelopeLabels>", { postmark: "Posted" }),
  },
  example: { label: "Send message", sentLabel: "Sent", type: "button" },
  live: false,
  client: true,
};
