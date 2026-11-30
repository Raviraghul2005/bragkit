import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "038",
  slug: "menu-board",
  name: "Menu Board",
  component: "MenuBoard",
  category: "landing",
  useFor: ["Pricing on a landing page", "Monthly and yearly plans", "A café or bar menu", "Price lists"],
  summary: "A felt letter board for a pricing table.",
  object: "A black felt letter board in an oak frame, with white peg letters pushed into its grooves.",
  moment: "Switch between monthly and yearly: every price is pulled off the board and the new one pushed in, letter by letter.",
  how: "Pass plans with a monthly and a yearly price, as printed. Prices that start with a number get the currency and /mo or /yr; words like Free stay as they are. The switch is a pair of radio buttons; listen with onPeriodChange. A plan with href becomes a link; featured sets it in the accent letters.",
  props: {
    title: { type: "string", default: "Pricing", description: "At the top of the board." },
    plans: {
      type: "json",
      shape: "{ name: string; monthly: string; yearly: string; note?: string; featured?: boolean; href?: string }[]",
      default: [
        { name: "Starter", monthly: "Free", yearly: "Free", note: "One project" },
        { name: "Pro", monthly: "12", yearly: "120", note: "Unlimited projects", featured: true },
        { name: "Team", monthly: "40", yearly: "400", note: "Up to 10 people" },
      ],
      description: "The plans, top to bottom.",
    },
    currency: { type: "string", default: "$", description: "Written before prices that are numbers." },
    period: { type: "enum", options: ["monthly", "yearly"], description: "The period shown." },
    tone: toneProp("plain", "the featured letters"),
    onPeriodChange: { type: "function", shape: '(period: "monthly" | "yearly") => void', description: "Called when the visitor switches." },
    labels: labelsProp("Partial<MenuBoardLabels>", { monthly: "Monthly", yearly: "Yearly", perMonth: "/mo", perYear: "/yr", period: "Billing period" }),
  },
  example: {
    title: "Pricing",
    currency: "$",
    plans: [
      { name: "Hobby", monthly: "Free", yearly: "Free", note: "One site" },
      { name: "Pro", monthly: "9", yearly: "90", note: "Ten sites, custom domain", featured: true },
      { name: "Studio", monthly: "29", yearly: "290", note: "Unlimited sites" },
    ],
  },
  live: false,
  client: true,
};
