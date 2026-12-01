import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "040",
  slug: "passport-stamps",
  name: "Passport Stamps",
  component: "PassportStamps",
  category: "events",
  job: "Places visited",
  keywords: ["travel", "countries", "stamps"],
  useFor: ["Places you have been, on a travel blog", "Cities a tour or conference visits", "Countries a shop ships to", "Trips in a booking history"],
  summary: "An open passport page, stamped with the places visited.",
  object: "An open passport page of pale security paper, with entry and exit stamps in rubber-stamp ink.",
  moment: "When it comes into view the stamps press on one by one, each a little crooked, in slightly uneven ink.",
  how: "Pass stamps with a place, a date and in or out. The stamps cycle through four shapes and three inks; set --bk-accent to stamp them all in your colour. It is a list for screen readers.",
  props: {
    stamps: {
      type: "json",
      shape: '{ place: string; date?: string; kind?: "in" | "out" }[]',
      default: [
        { place: "Lisbon", date: "12 MAR 2026" },
        { place: "Kyoto", date: "02 APR 2026" },
        { place: "Reykjavík", date: "18 JUN 2026", kind: "out" },
        { place: "Mexico City", date: "09 SEP 2026" },
      ],
      description: "The stamps, in order.",
    },
    label: { type: "string", default: "Places visited", description: "A name for the list, for screen readers." },
    pageNumber: { type: "number", default: 14, min: 1, max: 99, step: 1, description: "The page number in the corner." },
    tone: toneProp("plain", "nothing: the inks are the stamps' own"),
    labels: labelsProp("Partial<PassportStampsLabels>", { in: "Arrived", out: "Departed", page: "Visas" }),
  },
  example: {
    stamps: [
      { place: "Lisbon", date: "12 MAR 2026" },
      { place: "Kyoto", date: "02 APR 2026" },
      { place: "Cape Town", date: "18 JUN 2026", kind: "out" },
      { place: "Oaxaca", date: "09 SEP 2026" },
    ],
  },
  live: false,
  client: true,
};
