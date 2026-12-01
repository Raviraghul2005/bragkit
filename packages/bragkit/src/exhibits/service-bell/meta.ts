import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "080",
  slug: "service-bell",
  name: "Service Bell",
  component: "ServiceBell",
  category: "status",
  job: "Notification button",
  keywords: ["notifications", "bell", "badge count"],
  useFor: ["Notification buttons", "Unread counts", '"Call for help" buttons', "New orders in a shop's back office"],
  summary: "A notification button as a hotel desk bell with a count.",
  object: "A chrome hotel desk bell on a black base, with a small red tag showing the count.",
  moment:
    "Press it and it dings: the plunger goes down, the dome shivers and two rings of sound go out. When a new notification arrives it rings by itself and the tag flips to the new number.",
  how: 'One real button, named with the count ("Notifications, 3 new"). Pass count; when it goes up the bell rings on its own, so a new message is noticed without a sound. onPress is called on a press: open your list there. Counts above max show as 99+.',
  props: {
    count: { type: "number", default: 3, min: 0, max: 200, step: 1, description: "How many new things." },
    max: { type: "number", default: 99, min: 9, max: 999, step: 1, description: "Shown as max+ above this." },
    tone: toneProp("plain", "the count tag"),
    onPress: { type: "function", shape: "() => void", description: "Called when the bell is pressed." },
    labels: labelsProp("Partial<ServiceBellLabels>", { name: "Notifications, {count} new", none: "Notifications" }),
  },
  example: { count: 3 },
  live: false,
  client: true,
};
