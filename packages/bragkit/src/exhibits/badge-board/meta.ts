import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "023",
  slug: "badge-board",
  name: "Badge Board",
  component: "BadgeBoard",
  category: "data",
  job: "Achievements",
  keywords: ["badges", "rewards", "gamification"],
  useFor: ["Achievements in a learning app", "Community member badges", "Game progress", "Course milestones"],
  summary: "Enamel pins on a felt board, earned and still to earn.",
  object: "A felt board with enamel pins, and empty pressed outlines where the next ones will go.",
  moment: "Point at an earned pin (or tab to it) and it wiggles on its post and its name appears above it.",
  how: "Pass the badges with a label, an icon and earned. Twelve icons are built in (star, bolt, flame, leaf, heart, book, check, flag, moon, trophy, rocket, globe). Earned pins use your accent colour, or a colour per pin. Every pin is in the tab order with its name and whether it is earned, for keyboards and screen readers. It renders on the server.",
  props: {
    title: { type: "string", default: "Badges", description: "Over the board." },
    badges: { type: "json", shape: "{ label: string; icon?: string; earned?: boolean; color?: string }[]", description: "The pins." },
    tone: toneProp("plain", "the felt"),
    labels: labelsProp("Partial<BadgeBoardLabels>", { count: "{earned} of {total}", earned: "earned", locked: "not yet earned" }),
  },
  example: {
    title: "Badges",
    badges: [
      { label: "First lesson", icon: "book", earned: true },
      { label: "Seven-day streak", icon: "flame", earned: true },
      { label: "Night owl", icon: "moon", earned: true },
      { label: "Perfect score", icon: "star", earned: true },
      { label: "Helped a friend", icon: "heart" },
      { label: "Course finished", icon: "trophy" },
      { label: "Around the world", icon: "globe" },
      { label: "Launch day", icon: "rocket" },
    ],
  },
  live: false,
  client: false,
};
