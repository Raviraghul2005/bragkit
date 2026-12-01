import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "066",
  slug: "vending-machine",
  name: "Vending Machine",
  component: "VendingMachine",
  category: "landing",
  useFor: ["Pricing tables", "Choosing a plan or a package", "Product bundles in a shop", "Picking a tier in an app"],
  summary: "A pricing table in a vending machine.",
  object: "A vending machine with a lit sign, a glass front with each plan on its own steel coil, price tags on the shelf, and a tray behind a flap.",
  moment:
    "Choose a plan: its coil turns, the packet is pushed off and drops behind the glass, and a moment later the plan's card lands in the tray with its features and a sign-up button.",
  how: "The plans are real radio buttons, so arrow keys move between them; the tray is announced politely when it changes. Pass up to four plans with a name, a price, features and an href for the tray's button. It starts with the second plan in the tray (defaultValue to change it); onSelect tells you which plan was chosen.",
  props: {
    plans: {
      type: "json",
      shape: "{ value?: string; name: string; price: string; period?: string; features?: string[]; href?: string; cta?: string }[]",
      default: [
        { name: "Free", price: "$0", features: ["1 project", "Community help"] },
        { name: "Pro", price: "$12", period: "/mo", features: ["Unlimited projects", "Custom domain", "Email help"] },
        { name: "Team", price: "$40", period: "/mo", features: ["Everything in Pro", "10 seats", "Shared billing"] },
      ],
      description: "One to four plans, left to right.",
    },
    value: { type: "string", placeholder: "Pro", description: "The plan in the tray." },
    tone: toneProp("plain", "the cabinet"),
    onSelect: { type: "function", shape: "(value: string, plan: VendingPlan) => void", description: "Called when a plan is chosen." },
    labels: labelsProp("Partial<VendingMachineLabels>", { sign: "Plans", choose: "Choose a plan", cta: "Choose {name}" }),
  },
  example: {
    plans: [
      { name: "Free", price: "$0", features: ["1 project", "Community help"], href: "#" },
      { name: "Pro", price: "$12", period: "/mo", features: ["Unlimited projects", "Custom domain", "Email help"], href: "#" },
      { name: "Team", price: "$40", period: "/mo", features: ["Everything in Pro", "10 seats", "Shared billing"], href: "#" },
    ],
  },
  live: false,
  client: true,
};
