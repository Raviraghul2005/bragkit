import { labelsProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "029",
  slug: "countdown-clock",
  name: "Countdown Clock",
  component: "CountdownClock",
  category: "events",
  job: "Countdown timer",
  keywords: ["countdown", "timer", "launch", "date"],
  useFor: ["Launch countdowns", "Event start times", "Sale endings", "Waitlist openings"],
  summary: "A split-flap clock counting down to a moment.",
  object: "A small split-flap board with days, hours, minutes and seconds.",
  moment: "Every second the last digits flip over to the next number, like an airport board.",
  how: "Pass the moment as a date, a timestamp or text with a time zone. The visitor's clock does the counting, so the board shows dashes until it has loaded (the server cannot know the time). onComplete is called once at zero, and the board then says it has started. Screen readers get the time left without being read every second.",
  props: {
    to: { type: "string", default: "", placeholder: "2027-04-12T18:30:00Z", description: "The moment it counts down to." },
    caption: { type: "string", default: "Starts in", description: "A small heading on the board." },
    units: { type: "json", shape: '("days" | "hours" | "minutes" | "seconds")[]', default: ["days", "hours", "minutes", "seconds"], description: "Which units to show. One left out rolls into the next: without days, 52 hours." },
    seconds: { type: "boolean", default: true, description: "Show the seconds." },
    doneText: { type: "string", default: "It has started", description: "What the board says once the moment has come." },
    onComplete: { type: "function", shape: "() => void", description: "Called once when it reaches zero." },
    labels: labelsProp("Partial<CountdownClockLabels>", { days: "Days", hours: "Hours", minutes: "Min", seconds: "Sec", done: "It has started" }),
  },
  example: { to: "2027-04-12T18:30:00Z", caption: "Doors open in" },
  live: false,
  client: true,
};
