import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "026",
  slug: "scratch-card",
  name: "Scratch Card",
  component: "ScratchCard",
  category: "shop",
  job: "Prize reveal",
  keywords: ["scratch", "promo", "reveal", "game"],
  useFor: ["Promo codes and giveaways", "A reward after signing up", "A surprise discount at checkout", "Prizes in a game"],
  summary: "A scratch-off card that hides a prize under silver.",
  object: "A printed scratch card with a striped band and a silver scratch-off panel.",
  moment: "Scratch with the mouse or a finger and the silver comes away where you rub; once half is gone, the prize pops out.",
  how: "Pass the prize and listen with onReveal, which is called once. A button under the card scratches it all off, for keyboards and screen readers, and the prize is announced when it shows. Set revealed to show it scratched from the start.",
  props: {
    title: { type: "string", default: "Scratch to win", description: "Printed at the top." },
    prize: { type: "string", default: "20% off", description: "What is under the silver." },
    note: { type: "string", placeholder: "Code SCRATCH at checkout", description: "A line under the prize." },
    revealed: { type: "boolean", default: false, description: "Starts scratched off." },
    threshold: { type: "number", default: 0.5, min: 0.2, max: 0.9, step: 0.05, description: "How much has to be scratched off before the rest falls away." },
    tone: toneProp("plain", "the card"),
    onReveal: { type: "function", shape: "(prize: string) => void", description: "Called once, when the prize shows." },
    labels: labelsProp("Partial<ScratchCardLabels>", { scratch: "Scratch here", reveal: "Scratch it off", revealed: "Revealed: {prize}" }),
  },
  example: { title: "Scratch to win", prize: "Free shipping", note: "Code SCRATCH at checkout" },
  live: false,
  client: true,
};
