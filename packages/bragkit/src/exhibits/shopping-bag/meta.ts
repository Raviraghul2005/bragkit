import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "037",
  slug: "shopping-bag",
  name: "Shopping Bag",
  component: "ShoppingBag",
  category: "shop",
  job: "Cart button",
  keywords: ["cart", "basket", "bag", "shop"],
  useFor: ["Cart buttons", "Add to bag confirmations", "Wishlists", "Order counts"],
  summary: "A paper shopping bag that shows what is in your cart.",
  object: "A paper shopping bag with a rope handle and a round count tag tied to it.",
  moment: "When the count goes up, a small wrapped item drops into the bag, the bag bounces under its weight and the count tag swings on its string.",
  how: "Pass the number of items in the cart. It is a link with href (to your cart page) or a button with onClick, and its name for screen readers says how many items there are. Raise count when someone adds to the cart and the drop plays.",
  props: {
    count: { type: "number", default: 2, min: 0, max: 120, step: 1, description: "How many items are in the bag." },
    label: { type: "string", default: "Bag", description: "Printed on the bag." },
    href: { type: "string", placeholder: "/cart", description: "Makes the bag a link to your cart." },
    tone: toneProp("plain", "the bag"),
    onClick: { type: "function", shape: "() => void", description: "Called when the bag is pressed." },
    labels: labelsProp("Partial<ShoppingBagLabels>", { bag: "Bag, {count} items", items: "items" }),
  },
  example: { count: 2, label: "Bag" },
  live: false,
  client: true,
};
