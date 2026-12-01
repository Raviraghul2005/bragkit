import { toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "098",
  slug: "logbook",
  name: "Logbook",
  component: "Logbook",
  category: "landing",
  job: "Changelog",
  keywords: ["changelog", "release notes", "updates"],
  useFor: ["Changelogs and release notes", '"What\'s new" sections', "A project diary", "Status history"],
  summary: "A changelog typed in a logbook.",
  object: "A page of a ruled logbook with a red margin, typed on a typewriter.",
  moment: "When it comes into view the newest entry types itself in, a letter at a time, one line after another; the older ones are already there.",
  how: "A section with a heading (level) and an ordered list of entries, newest first: a date, a title and lines of what changed. fresh sets how many of the newest entries type in. The text is all there from the start for screen readers and search engines; the typing is only a picture.",
  props: {
    title: { type: "string", default: "Changelog", description: "The page title." },
    entries: {
      type: "json",
      shape: "{ date: string; title: string; items?: string[] }[]",
      default: [
        { date: "30 Nov", title: "v3.0", items: ["New: lamp switch for dark mode", "New: waitlist ticket machine"] },
        { date: "12 Nov", title: "v2.4", items: ["Faster first load", "Fixed the date picker on Safari"] },
      ],
      description: "Newest first.",
    },
    fresh: { type: "number", default: 1, min: 0, max: 5, step: 1, description: "How many of the newest entries type in." },
    level: { type: "number", default: 2, min: 1, max: 6, step: 1, description: "The title's heading level." },
    tone: toneProp("plain", "the margin and the titles"),
  },
  example: {},
  live: false,
  client: true,
};
