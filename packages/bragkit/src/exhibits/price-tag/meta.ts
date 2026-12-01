import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "032",
  slug: "price-tag",
  name: "Price Tag",
  component: "PriceTag",
  category: "shop",
  job: "Product price",
  keywords: ["price", "sale", "discount", "product"],
  useFor: ["Product pages", "Sale prices", "Pricing on a landing page", "Shop windows"],
  summary: "A price tag on a string that swings when touched.",
  object: "A card price tag hanging from a nail on a string.",
  moment: "Point at it or tap it and it swings on its string and settles; each touch swings it the other way.",
  how: "Pass the price as text, or as a number with a currency in front. Add was and the tag shows a sale: a sale badge, the old price crossed out and the new one in the accent colour. With href the whole tag is a link.",
  props: {
    label: { type: "string", default: "Linen shirt", description: "What it is, small at the top." },
    price: { type: "string", default: "48", description: "The price, as text, or a number put after currency." },
    was: { type: "string", placeholder: "64", description: "The old price. Given, the tag shows a sale." },
    currency: { type: "string", default: "$", description: "Put before a number price." },
    note: { type: "string", placeholder: "Free returns", description: "A small line under the price." },
    href: { type: "string", placeholder: "https://", description: "Makes the tag a link." },
    tone: toneProp("plain", "the tag"),
    labels: labelsProp("Partial<PriceTagLabels>", { sale: "Sale", was: "was {price}", now: "now {price}" }),
  },
  example: { label: "Linen shirt", price: 48, was: 64, note: "Free returns" },
  live: false,
  client: true,
};
