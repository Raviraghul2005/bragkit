import { finishProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "077",
  slug: "filing-cabinet",
  name: "Filing Cabinet",
  component: "FilingCabinet",
  category: "landing",
  job: "FAQ",
  keywords: ["faq", "accordion", "questions", "collapse"],
  useFor: ["FAQ sections", "Help and support pages", "Docs that open and close", "Any accordion"],
  avoidFor: ["Navigation menus", "Content everyone needs to read (do not hide it in an accordion)"],
  summary: "An FAQ: questions that open to show their answer, sliding out like drawers.",
  object: "A steel filing cabinet. In the subtle finish it shows in the steel drawer pull round each chevron and the answer sliding out like a drawer; in full, each question is a drawer with a card holder and the answer is filed in a manila folder.",
  moment: "Open a question: the pull turns, takes the accent, and the answer slides out from under it like a drawer.",
  how: "Each question is a button inside a heading (level), with aria-expanded, and the answer is a region it controls: the accordion pattern. Up and Down move between questions, Home and End go to the ends. single keeps one open at a time; defaultOpen picks those open at load (-1 for none); pass open to control it. Answers and the footer can be your own content with links.",
  props: {
    items: {
      type: "json",
      shape: "{ question: string; answer: ReactNode; id?: string }[]",
      default: [
        { question: "Is there a free plan?", answer: "Yes. One project is free for as long as you like." },
        { question: "Can I cancel any time?", answer: "Yes. Cancel from your account page and you won't be charged again." },
        { question: "Do you offer refunds?", answer: "Within 14 days of paying, for any reason. Email us and we'll send it back." },
        { question: "Can I use it for client work?", answer: "Yes. Every plan includes commercial use." },
      ],
      description: "The questions, top to bottom.",
    },
    defaultOpen: { type: "number", default: 0, min: -1, max: 9, step: 1, description: "The question open at load (or a list of them). -1 for none." },
    open: { type: "json", shape: "number[]", description: "The questions open now, by index. Pass it to control the list." },
    single: { type: "boolean", default: true, description: "Only one answer open at a time." },
    footer: { type: "string", placeholder: "Still have questions? Write to us.", description: "Under the list. Can be your own content with a link." },
    level: { type: "number", default: 3, min: 2, max: 6, step: 1, description: "The heading level of each question." },
    finish: finishProp("a steel filing cabinet, one drawer per question, the question on a card in a holder and the answer in a manila folder."),
    tone: toneProp("plain", "the open question's pull"),
    onToggle: { type: "function", shape: "(index: number, open: boolean, id: string) => void", description: "Called when a question opens or closes." },
  },
  example: {
    items: [
      { question: "Is there a free plan?", answer: "Yes. One project is free for as long as you like." },
      { question: "Can I cancel any time?", answer: "Yes. Cancel from your account page and you won't be charged again." },
      { question: "Do you offer refunds?", answer: "Within 14 days of paying, for any reason. Email us and we'll send it back." },
      { question: "Can I use it for client work?", answer: "Yes. Every plan includes commercial use." },
    ],
    footer: "Still have questions? Write to hello@example.com.",
  },
  live: false,
  client: true,
};
