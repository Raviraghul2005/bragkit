import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "030",
  slug: "schedule-board",
  name: "Schedule Board",
  component: "ScheduleBoard",
  category: "events",
  job: "Event schedule",
  keywords: ["agenda", "programme", "timetable"],
  useFor: ["Conference programmes", "Meetup agendas", "Class timetables", "Release schedules"],
  summary: "An event's programme on a departures board.",
  object: "A split-flap departures board, one row per session.",
  moment: "When it comes into view the rows flip down into place one after another. The session on now has a lit lamp; finished ones are dimmed.",
  how: "Pass the sessions with a time, a title, an optional place and a status: now, next or done, or a short word of your own. It is a real table, so screen readers read it by column. Long titles are cut with an ellipsis to keep the board's rows even.",
  props: {
    caption: { type: "string", default: "Today", description: "The heading on the board." },
    items: { type: "json", shape: "{ time: string; title: string; place?: string; status?: string }[]", description: "The sessions." },
    tone: toneProp("plain", "the board"),
    labels: labelsProp("Partial<ScheduleBoardLabels>", { time: "Time", session: "Session", status: "Status", now: "Now", next: "Next", done: "Done" }),
  },
  example: {
    caption: "Main stage",
    items: [
      { time: "09:30", title: "Doors and coffee", place: "Foyer", status: "done" },
      { time: "10:00", title: "Opening talk", place: "Hall A", status: "now" },
      { time: "11:15", title: "Designing for slow networks", place: "Hall B", status: "next" },
      { time: "12:30", title: "Lunch", place: "Garden" },
    ],
  },
  live: false,
  client: true,
};
