import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "035",
  slug: "bank-card",
  name: "Bank Card",
  component: "BankCard",
  category: "shop",
  useFor: ["Saved payment methods", "Fintech landing pages", "Gift and loyalty cards", "Checkout summaries"],
  summary: "A payment card that tilts toward the pointer and turns over.",
  object: "A plastic payment card with a chip, an embossed number and a magnetic stripe on the back.",
  moment: "Move the pointer over it and the card tilts toward it, with light sliding across the surface. Press it and it turns over to show the back.",
  how: "It is a picture of a card, not a payment form: it never asks for card details. Pass the last four digits (it hides all but the last four of anything longer), a name, the expiry and your own name for the card. No card network logos are drawn. Plain takes your --bk-accent as the card colour.",
  props: {
    issuer: { type: "string", default: "Debit", description: "Your own name for the card, top left." },
    number: { type: "string", default: "4821", description: "The card number. Only the last four digits are shown." },
    masked: { type: "boolean", default: true, description: "Hide all but the last four digits, and the security code. Turn it off only for a made-up card." },
    cvv: { type: "string", default: "•••", description: "Printed on the back. Shown as dots while masked is on." },
    name: { type: "string", default: "A. Customer", description: "The cardholder." },
    expiry: { type: "string", default: "08/29", description: "Valid thru." },
    flipped: { type: "boolean", default: false, description: "Shows the back." },
    tone: toneProp("plain", "the card (plain is graphite, or your accent)"),
    onFlip: { type: "function", shape: "(back: boolean) => void", description: "Called with the side now showing." },
    labels: labelsProp("Partial<BankCardLabels>", { turn: "Turn the card over", validThru: "Valid thru", cardholder: "Cardholder", security: "Security code", back: "This card is for display. Keep your real card details private." }),
  },
  example: { issuer: "Everyday", number: "4821", name: "A. Customer", expiry: "08/29" },
  live: false,
  client: true,
};
