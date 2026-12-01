import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "034",
  slug: "coupon",
  name: "Coupon",
  component: "Coupon",
  category: "shop",
  job: "Coupon code",
  keywords: ["discount", "promo code", "voucher", "copy"],
  useFor: ["Discount codes", "Welcome offers", "Referral codes", "Gift and promo codes"],
  summary: "A coupon you cut out to copy its code.",
  object: "A paper coupon printed with a dashed cut line, and a pair of scissors on the line.",
  moment: "Press it: the scissors run all the way round the dashed line, the page around it drops away and the coupon lifts out, crooked, on its own shadow. The code is copied.",
  how: "Pass the offer and the code. Pressing copies the code to the clipboard and calls onCopy with it; after the first cut, each press just copies again. The words 'Code copied' are announced to screen readers. If the browser does not allow copying, it says so and selects the code, so the visitor can copy it by hand. Set cut to show it cut out from the start.",
  props: {
    offer: { type: "string", default: "20% off", description: "The offer, large." },
    note: { type: "string", placeholder: "Your first order", description: "A line under the offer." },
    code: { type: "string", default: "SPRING20", description: "The code to copy." },
    expires: { type: "string", placeholder: "Ends 30 April", description: "Small print at the bottom." },
    cut: { type: "boolean", default: false, description: "Starts already cut out." },
    tone: toneProp("plain", "the paper"),
    onCopy: { type: "function", shape: "(code: string, copied: boolean) => void", description: "Called with the code after the cut. copied is false when the browser did not allow copying." },
    labels: labelsProp("Partial<CouponLabels>", { copy: "Cut out and copy the code {code}", copied: "Code copied", failed: "Copy the code: {code}", code: "Code" }),
  },
  example: { offer: "20% off", note: "Your first order", code: "SPRING20", expires: "Ends 30 April" },
  live: false,
  client: true,
};
