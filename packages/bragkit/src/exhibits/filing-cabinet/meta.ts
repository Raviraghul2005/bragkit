import { toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "077",
  slug: "filing-cabinet",
  name: "Filing Cabinet",
  component: "FilingCabinet",
  category: "landing",
  useFor: ["FAQ sections", "Help and support pages", "Docs that open and close", "Any accordion"],
  summary: "An FAQ as a steel filing cabinet with a drawer for each question.",
  object: "A painted steel filing cabinet with drawers, each with a pull handle and a card holder with a question on it.",
  moment: "Open a drawer: its front comes toward you and the drawer slides out, showing the answer filed inside on a manila folder.",
  how: "Each question is a button inside a heading (level), with aria-expanded, and the answer is a region it controls: the accordion pattern, so screen readers and keyboards work as expected. single keeps one drawer open at a time; defaultOpen picks the one open at load (-1 for none). Answers can be text or your own content.",
  props: {
    items: {
      type: "json",
      shape: "{ question: string; answer: ReactNode }[]",
      default: [
        { question: "Is there a free plan?", answer: "Yes. One project is free for as long as you like." },
        { question: "Can I cancel any time?", answer: "Yes. Cancel from your account page and you won't be charged again." },
        { question: "Do you offer refunds?", answer: "Within 14 days of paying, for any reason. Email us and we'll send it back." },
      ],
      description: "One drawer per question.",
    },
    defaultOpen: { type: "number", default: 0, min: -1, max: 9, step: 1, description: "The drawer open at load. -1 for none." },
    single: { type: "boolean", default: true, description: "Only one drawer open at a time." },
    level: { type: "number", default: 3, min: 2, max: 6, step: 1, description: "The heading level of each question." },
    tone: toneProp("plain", "the cabinet"),
    onToggle: { type: "function", shape: "(index: number, open: boolean) => void", description: "Called when a drawer opens or closes." },
  },
  example: {
    items: [
      { question: "Is there a free plan?", answer: "Yes. One project is free for as long as you like." },
      { question: "Can I cancel any time?", answer: "Yes. Cancel from your account page and you won't be charged again." },
      { question: "Do you offer refunds?", answer: "Within 14 days of paying, for any reason. Email us and we'll send it back." },
    ],
  },
  live: false,
  client: true,
};
