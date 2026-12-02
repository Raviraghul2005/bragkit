import { labelsProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "033",
  slug: "receipt",
  name: "Receipt",
  component: "Receipt",
  category: "shop",
  job: "Order summary",
  keywords: ["receipt", "invoice", "order", "checkout"],
  useFor: ["Order confirmations", "Checkout summaries", "Invoices and bills", "Answers from an AI, printed"],
  summary: "A till receipt that prints itself out.",
  object: "A thermal till receipt coming out of a printer slot.",
  moment: "When it comes into view the paper feeds out of the slot in short jerks, one printed line at a time.",
  how: "Pass the items with their price and quantity; the subtotal and total are added up for you, or pass total yourself. Numbers get the currency in front; pass format to use your own currency rules (for example Intl.NumberFormat). Prices can also be text you have formatted already.",
  props: {
    title: { type: "string", default: "Corner Shop", description: "The shop's name, printed at the top." },
    lines: { type: "json", shape: "string[]", default: [], description: "Small lines under the name: an address, a date, an order number." },
    items: { type: "json", shape: "{ label: string; qty?: number; price: number | string }[]", description: "What was bought." },
    tax: { type: "number", min: 0, max: 100, step: 0.01, description: "The tax amount. Left out, there is no tax line." },
    total: { type: "string", description: "The total. Left out, it is the items plus tax." },
    currency: { type: "string", default: "$", description: "Put before every number." },
    format: { type: "function", shape: "(amount: number) => string", description: "Turns a number into text, for your own currency rules." },
    footer: { type: "string", default: "Thank you", description: "The last line." },
    labels: labelsProp("Partial<ReceiptLabels>", { subtotal: "Subtotal", tax: "Tax", total: "Total" }),
  },
  example: {
    title: "Corner Shop",
    lines: ["14 Mill Lane", "Order 2041 · 09:12"],
    items: [
      { label: "Flat white", qty: 2, price: 3.4 },
      { label: "Almond croissant", price: 3.9 },
      { label: "Oat milk", price: 0.5 },
    ],
    tax: 0.97,
  },
  live: false,
  client: true,
};
