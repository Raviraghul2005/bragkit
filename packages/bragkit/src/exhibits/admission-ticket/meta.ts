import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "027",
  slug: "admission-ticket",
  name: "Admission Ticket",
  component: "AdmissionTicket",
  category: "events",
  useFor: ["Event tickets", "Check-in screens", "Waitlist confirmations", "Order confirmations"],
  summary: "A paper ticket with a stub you can tear off.",
  object: "A paper admission ticket with a perforated stub.",
  moment: "Drag the stub sideways, or press it, and it tears off along the perforation and falls away.",
  how: "Pass the event, date, doors time, place, seat and ticket number; leave any of them out and the space closes up. onTear tells you when a visitor tears the stub, which you can use as a check-in. Set torn to show a ticket that has already been used.",
  props: {
    title: { type: "string", default: "Spring Meetup", description: "The event." },
    date: { type: "string", default: "12 April 2027", description: "Printed as you write it." },
    time: { type: "string", default: "18:30", description: "When the doors open." },
    place: { type: "string", default: "Hall B", description: "Where." },
    seat: { type: "string", placeholder: "C14", description: "Printed large on the stub." },
    number: { type: "string", default: "000184", description: "The ticket number." },
    torn: { type: "boolean", default: false, description: "Show the stub already torn off." },
    tone: toneProp("plain", "the ticket"),
    onTear: { type: "function", shape: "() => void", description: "Called when a visitor tears the stub off." },
    labels: labelsProp("Partial<AdmissionTicketLabels>", { caption: "Admission", admit: "Admit one", date: "Date", time: "Doors", place: "Place", seat: "Seat", no: "No. {number}", tear: "Tear off the stub", torn: "Stub torn off" }),
  },
  example: { title: "Spring Meetup", date: "12 April 2027", time: "18:30", place: "Hall B", seat: "C14", number: "000184" },
  live: false,
  client: true,
};
