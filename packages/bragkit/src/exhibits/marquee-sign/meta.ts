import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "088",
  slug: "marquee-sign",
  name: "Marquee Sign",
  component: "MarqueeSign",
  category: "landing",
  job: "Announcement bar",
  keywords: ["banner", "announcement", "news bar"],
  useFor: ["Announcement bars", "Launch and release news", "Sales and events at the top of a page", '"New" notices'],
  summary: "An announcement bar as a theatre marquee.",
  object: "A theatre marquee: a lit letter board with black peg letters in a painted frame lined with bulbs.",
  moment: "The bulbs chase round the frame without end, the way a cinema sign calls you in.",
  how: "A labelled aside. With href the board is a link; with onClose a close button shows and the sign hides itself. Long messages get smaller to fit two lines. With reduced motion the bulbs stand still, half of them lit.",
  props: {
    message: { type: "string", default: "Now showing: version 3", description: "The announcement." },
    note: { type: "string", placeholder: "See what's new", description: "A small line under it." },
    href: { type: "string", placeholder: "/changelog", description: "Makes the board a link." },
    tone: toneProp("plain", "the frame"),
    onClose: { type: "function", shape: "() => void", description: "Shows a close button; called when it is pressed." },
    labels: labelsProp("Partial<MarqueeSignLabels>", { close: "Dismiss" }),
  },
  example: { message: "Now showing: version 3", note: "See what's new", href: "#" },
  live: false,
  client: true,
};
