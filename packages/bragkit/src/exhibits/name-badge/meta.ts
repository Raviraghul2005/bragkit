import { toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "028",
  slug: "name-badge",
  name: "Name Badge",
  component: "NameBadge",
  category: "events",
  job: "Speaker or team card",
  keywords: ["team", "person", "profile", "speaker"],
  useFor: ["Speaker and team pages", "Event registration confirmations", "Profile cards in a community", "Conference sites"],
  summary: "A conference name badge on a lanyard.",
  object: "A printed badge in a clear plastic sleeve, clipped to a lanyard.",
  moment: "Move the pointer over it and the badge tilts toward it as light slides across the plastic. Tap it and it swings on the lanyard.",
  how: "Pass the name and anything else you want printed: surname, role, company, the event, and the kind of pass in the strip at the bottom. The lanyard, the event band and the pass strip take your accent colour. It shows information and is not a button.",
  props: {
    name: { type: "string", default: "Sam", description: "The first name, printed large." },
    surname: { type: "string", placeholder: "Rivera", description: "The rest of the name." },
    role: { type: "string", placeholder: "Designer", description: "A job or a role." },
    company: { type: "string", placeholder: "Northwind", description: "Where they work." },
    event: { type: "string", default: "Spring Meetup 2027", description: "The event, in the band at the top." },
    kind: { type: "string", default: "Attendee", description: "The kind of pass, in the strip at the bottom." },
    tone: toneProp("plain", "the badge"),
  },
  example: { name: "Sam", surname: "Rivera", role: "Product designer", company: "Northwind", kind: "Speaker" },
  live: false,
  client: true,
};
