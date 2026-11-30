import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "067",
  slug: "fortune-cookie",
  name: "Fortune Cookie",
  component: "FortuneCookie",
  category: "landing",
  useFor: ["Cookie consent banners", "A privacy notice", "A welcome message with a choice", "Small yes / no questions"],
  summary: "A cookie consent card that cracks open a fortune cookie.",
  object: "A golden fortune cookie with a paper fortune folded inside it.",
  moment:
    "Accept or decline: either way the cookie cracks in two, the halves fall apart, and a paper fortune unrolls between them with a line for the choice you made.",
  how: "Two real buttons of the same size, so declining is as easy as accepting. onChoice gets true or false at once: save the choice there. onDone comes about two seconds later, after the fortune has been read: hide the banner there. The fortune is announced to screen readers. Put it in a fixed corner of your page yourself.",
  props: {
    message: { type: "string", default: "We use cookies to see how the site is used.", description: "The message." },
    policyHref: { type: "string", placeholder: "/cookies", description: "A link to your cookie policy." },
    readFor: { type: "number", default: 2200, min: 0, max: 8000, step: 100, description: "How long the fortune shows before onDone, in ms." },
    tone: toneProp("plain", "the card"),
    onChoice: { type: "function", shape: "(accepted: boolean) => void", description: "Called at once with the choice." },
    onDone: { type: "function", shape: "() => void", description: "Called when the fortune has been read." },
    labels: labelsProp("Partial<FortuneCookieLabels>", {
      region: "Cookie consent",
      accept: "Accept",
      decline: "Decline",
      more: "Read more",
      accepted: "Thank you. A sweet visit is ahead of you.",
      declined: "Only the cookies the site needs, then.",
    }),
  },
  example: { message: "We use cookies to see how the site is used.", policyHref: "#" },
  live: false,
  client: true,
};
