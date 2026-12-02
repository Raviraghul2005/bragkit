import type { FieldUI, PanelUI } from "./panel";

/**
 * Per-component choices for the personalisation panel: plain labels, groups, the fields of list
 * items, and example presets. Anything not set here is worked out from the component's meta.
 * Example content is invented and never anyone's real data.
 */

/** The value and the words shown for each option of a choice control (radio buttons, a select). */
const optionFields: Record<string, FieldUI> = {
  value: { label: "Value", hint: "Sent with the form." },
  label: { label: "Shown as" },
  note: { label: "Small note" },
};
const options = (item = "Option"): FieldUI => ({ label: "Options", item, fields: optionFields, blank: { value: "", label: "" } });

export const panelConfig: Record<string, PanelUI> = {
  // ---------- Controls ----------
  "tally-counter": {
    fields: {
      label: { hint: "The visible label above it." },
      unit: { placeholder: "people", hint: "What is counted, after the number." },
      reset: { label: "Reset button" },
    },
    presets: [
      { name: "Guests", values: { label: "Guests", unit: "people", min: 1, max: 12, defaultValue: 2 } },
      { name: "Tickets", values: { label: "Tickets", min: 0, max: 10, defaultValue: 1, reset: true } },
      { name: "Cart", values: { label: "Quantity", min: 1, max: 99, defaultValue: 1 } },
    ],
  },
  "pull-chain": {
    fields: {
      label: { hint: "What screen readers hear. The lamp itself shows no words." },
      defaultChecked: { label: "Light on at the start" },
    },
  },
  "light-switch": {
    fields: { description: { label: "Hint under the label" } },
    presets: [
      { name: "Notifications", values: { label: "Email notifications", description: "When someone replies to you", defaultChecked: true } },
      { name: "Dark mode", values: { label: "Dark mode", description: "Easier on the eyes at night" } },
      { name: "Newsletter", values: { label: "Monthly newsletter", description: "One email a month, no spam" } },
    ],
  },
  fader: {
    fields: { marks: { group: "Layout", label: "Tick marks" }, unit: { placeholder: "%", hint: "Written after the number." } },
    presets: [
      { name: "Volume", values: { label: "Volume", unit: "%", defaultValue: 70 } },
      { name: "Temperature", values: { label: "Temperature", unit: "°", min: 10, max: 30, step: 1, marks: 10, defaultValue: 21 } },
      { name: "Discount", values: { label: "Discount", unit: "%", min: 0, max: 50, step: 5, marks: 10, defaultValue: 15 } },
    ],
  },
  "preset-buttons": {
    fields: { options: options(), defaultValue: { label: "Chosen at the start", hint: "The value of one option." } },
    presets: [
      { name: "Sizes", values: { label: "Size", options: [{ value: "s", label: "S" }, { value: "m", label: "M" }, { value: "l", label: "L" }, { value: "xl", label: "XL" }], defaultValue: "m" } },
      { name: "Storage", values: { label: "Storage", options: [{ value: "128", label: "128 GB" }, { value: "256", label: "256 GB" }, { value: "512", label: "512 GB" }], defaultValue: "256" } },
      { name: "Delivery", values: { label: "Delivery", options: [{ value: "standard", label: "Standard" }, { value: "express", label: "Express" }, { value: "next", label: "Next day" }], defaultValue: "standard" } },
    ],
  },
  "gear-shift": {
    fields: { options: options(), defaultValue: { label: "Chosen at the start", hint: "The value of one option." } },
    presets: [
      { name: "Billing", values: { label: "Billing", options: [{ value: "monthly", label: "Monthly" }, { value: "yearly", label: "Yearly" }], defaultValue: "yearly" } },
      { name: "View", values: { label: "View", options: [{ value: "list", label: "List" }, { value: "grid", label: "Grid" }, { value: "map", label: "Map" }], defaultValue: "grid" } },
      { name: "Units", values: { label: "Units", options: [{ value: "metric", label: "Metric" }, { value: "imperial", label: "Imperial" }], defaultValue: "metric" } },
    ],
  },
  "tick-box": {
    fields: { description: { label: "Hint under the label" } },
    presets: [
      { name: "Terms", values: { label: "I agree to the terms", required: true } },
      { name: "Newsletter", values: { label: "Email me when it ships", description: "One email, no more.", defaultChecked: true } },
      { name: "Gift", values: { label: "This is a gift", description: "We leave the price off the receipt." } },
    ],
  },

  // ---------- Forms ----------
  "rsvp-card": {
    fields: {
      title: { label: "Event" },
      date: { label: "When", placeholder: "Fri 12 June, 7pm", hint: "Written as you want it shown." },
      place: { label: "Where" },
      value: { label: "Answer", group: "Behaviour", hint: "Shows the card already answered." },
      options: { label: "Answers", item: "Answer", fields: { value: { label: "Value" }, label: { label: "Button" }, stamp: { label: "Stamp" } }, blank: { value: "", label: "", stamp: "" } },
      level: { label: "Heading level" },
    },
    presets: [
      { name: "Launch party", values: { title: "Launch party", date: "Fri 12 June, 7pm", place: "The Old Mill, Leeds" } },
      { name: "Wedding", values: { title: "Priya and Tom", date: "Saturday 5 September, 2pm", place: "Kew Gardens, London" } },
      { name: "Meetup", values: { title: "React meetup", date: "Thursday 3 March, 6:30pm", place: "Room 2, The Library" } },
    ],
  },
  envelope: {
    fields: { label: { label: "Button text" }, sentLabel: { label: "Text once sent" }, sent: { label: "Show as sent", group: "Behaviour" } },
    presets: [
      { name: "Contact", values: { label: "Send message", sentLabel: "Sent" } },
      { name: "Feedback", values: { label: "Send feedback", sentLabel: "Thank you" } },
      { name: "Invite", values: { label: "Send invite", sentLabel: "Invite sent" } },
    ],
  },
  "combination-lock": {
    fields: {
      label: { hint: "Above the boxes." },
      length: { label: "Boxes", group: "Content", hint: "How many characters, 3 to 8." },
      charset: { label: "Characters", group: "Content", hint: "Digits bring up the number keyboard on phones." },
      sentTo: { label: "Sent to" },
      description: { label: "Your own line", group: "Advanced" },
      mask: { label: "Hide the code", group: "Behaviour" },
      split: { label: "Gap in the middle", group: "Layout" },
      code: { label: "Right code (demo)", group: "Behaviour", hint: "For demos only: the code it accepts, checked in the browser." },
      status: { label: "State", group: "Behaviour" },
      error: { label: "Error message", group: "Behaviour" },
      resend: { label: "Resend button", group: "Behaviour" },
      resendDelay: { label: "Resend wait (seconds)", group: "Behaviour" },
    },
    presets: [
      { name: "Email code", values: { sentTo: "sam@example.com", code: "123456" } },
      { name: "Phone PIN", values: { label: "PIN", length: 4, mask: true, resend: false, code: "2468" } },
      { name: "Invite code", values: { label: "Invite code", length: 8, charset: "both", resend: false, code: "BRAG2026" } },
    ],
  },
  "rubber-stamp": {
    fields: { text: { label: "Text to copy" }, showText: { label: "Show the text" }, resetAfter: { label: "Back after (ms)" } },
    presets: [
      { name: "Install", values: { text: "npm i bragkit" } },
      { name: "Coupon", values: { text: "SPRING20" } },
      { name: "Email", values: { text: "hello@example.com" } },
    ],
  },
  "mail-slot": {
    fields: {
      accept: { label: "Accepted files", placeholder: "image/*,.pdf", hint: "File types, as in an input's accept: image/*, .pdf, .docx." },
      multiple: { label: "More than one file", group: "Content" },
      maxSize: { label: "Largest file (bytes)", step: 100000, hint: "5 MB is 5242880." },
      maxFiles: { label: "Most files" },
      hint: { label: "Line under the drop area" },
      files: {
        label: "Files in the list",
        item: "File",
        fields: { name: { label: "File name" }, size: { label: "Size (bytes)", kind: "number", min: 0, step: 1000 }, progress: { label: "Uploaded (0 to 1)", kind: "number", min: 0, max: 1, step: 0.05 }, done: { label: "Done", kind: "boolean" }, error: { label: "Error" } },
        blank: { name: "photo.jpg", size: 1200000, progress: 0.3 },
      },
    },
    presets: [
      { name: "Photos", values: { accept: "image/*", multiple: true, maxSize: 5242880, maxFiles: 10, files: [{ name: "kitchen.jpg", size: 3200000, progress: 0.64 }] } },
      { name: "Documents", values: { accept: ".pdf,.docx", multiple: true, maxSize: 10485760, files: [{ name: "floor-plan.pdf", size: 1840000, done: true }] } },
      { name: "One avatar", values: { accept: "image/png,image/jpeg", multiple: false, maxSize: 2097152, files: [] } },
    ],
  },
  rolodex: {
    fields: { options: { ...options("Card"), label: "Cards" }, defaultValue: { label: "Showing at the start", hint: "The value of one card." } },
    presets: [
      { name: "Cities", values: { label: "City", options: [{ value: "ams", label: "Amsterdam", note: "Netherlands" }, { value: "cph", label: "Copenhagen", note: "Denmark" }, { value: "lis", label: "Lisbon", note: "Portugal" }], defaultValue: "cph" } },
      { name: "Plans", values: { label: "Plan", options: [{ value: "free", label: "Free", note: "For trying it out" }, { value: "pro", label: "Pro", note: "For freelancers" }, { value: "team", label: "Team", note: "Up to 20 people" }], defaultValue: "pro" } },
      { name: "Time zones", values: { label: "Time zone", options: [{ value: "utc", label: "UTC", note: "London in winter" }, { value: "cet", label: "CET", note: "Paris, Berlin" }, { value: "jst", label: "JST", note: "Tokyo" }], defaultValue: "cet" } },
    ],
  },
  padlock: {
    fields: { defaultValue: { label: "Starts with", hint: "Shown filled in, to preview the strength." }, minLength: { label: "Shortest allowed" } },
    presets: [
      { name: "Weak", values: { defaultValue: "abc" } },
      { name: "Fair", values: { defaultValue: "tulip-7" } },
      { name: "Strong", values: { defaultValue: "Tulip-garden-1984!" } },
    ],
  },
  "wall-calendar": {
    fields: {
      defaultValue: { label: "Chosen date", kind: "date" },
      month: { label: "Month shown", kind: "month", hint: "The month it opens on. Default: the chosen date's month." },
      min: { label: "Earliest date", kind: "date" },
      max: { label: "Latest date", kind: "date" },
      locale: { label: "Language", group: "Layout", hint: "Month and day names: en-GB, de-DE, ja-JP." },
      weekStartsOn: { label: "Week starts on", group: "Layout", hint: "1 is Monday, 0 is Sunday." },
    },
    presets: [
      { name: "Booking", values: { label: "Check-in", defaultValue: "2026-06-12", min: "2026-06-01" } },
      { name: "Birthday", values: { label: "Date of birth", defaultValue: "1994-03-21" } },
      { name: "German", values: { label: "Datum wählen", locale: "de-DE", defaultValue: "2026-10-03" } },
    ],
  },
  "wax-seal": {
    fields: { count: { label: "Likes" } },
    presets: [
      { name: "Post", values: { count: 128 } },
      { name: "New", values: { count: 0 } },
      { name: "Popular", values: { count: 24800, defaultPressed: true } },
    ],
  },
  magnifier: {
    fields: { defaultValue: { label: "Starts with", hint: "Words already typed." } },
    presets: [
      { name: "Shop", values: { defaultValue: "wool socks", labels: { placeholder: "Search the shop" } } },
      { name: "Docs", values: { defaultValue: "", labels: { label: "Search the docs", placeholder: "Search the docs" } } },
      { name: "Recipes", values: { defaultValue: "lemon cake", labels: { label: "Search recipes", placeholder: "Search recipes" } } },
    ],
  },
  "gift-tags": {
    fields: { defaultValue: { label: "Starting tags", item: "Tag", kind: "strings" }, max: { label: "Most tags" } },
    presets: [
      { name: "Skills", values: { defaultValue: ["Design", "React", "Type"], labels: { label: "Skills" } } },
      { name: "Interests", values: { defaultValue: ["Hiking", "Film"], labels: { label: "Interests" }, max: 5 } },
      { name: "Empty", values: { defaultValue: [], labels: { label: "Tags" } } },
    ],
  },
  "star-stickers": {
    fields: { defaultValue: { label: "Starting rating" }, max: { label: "Stars", group: "Content" } },
    presets: [
      { name: "Five stars", values: { defaultValue: 4, max: 5 } },
      { name: "Ten", values: { defaultValue: 7, max: 10 } },
      { name: "Unrated", values: { defaultValue: 0, max: 5 } },
    ],
  },
  // ---------- Landing page ----------
  "menu-board": {
    fields: {
      plans: {
        item: "Plan",
        fields: {
          name: { label: "Name" },
          description: { label: "Who it is for" },
          price: { label: "Price per month", kind: "amount", hint: "A number, or words such as Custom or Free." },
          yearlyPrice: { label: "Yearly price per month", kind: "number", min: 0, hint: "Leave empty to use the yearly discount." },
          was: { label: "Old price", kind: "number", min: 0 },
          perSeat: { label: "Per seat", kind: "boolean" },
          highlighted: { label: "Most popular", kind: "boolean" },
          badge: { label: "Badge" },
          featuresIntro: { label: "Line above the features" },
          features: { label: "Features", item: "Feature", fromString: "text", fields: { text: { label: "Feature" }, included: { label: "Included", kind: "boolean" } }, blank: { text: "", included: true } },
          cta: { label: "Button text" },
          href: { label: "Button link", kind: "url" },
          note: { label: "Note under the button" },
          id: { kind: "hidden" },
        },
        blank: { name: "New plan", description: "", price: 0, features: [], cta: "" },
      },
      currency: { label: "Currency", placeholder: "USD", hint: "A currency code: USD, EUR, GBP, JPY." },
      locale: { label: "Number format", group: "Layout", hint: "en-US $1,200.00 · de-DE 1.200,00 €." },
      yearlyDiscount: { label: "Yearly discount (%)", group: "Content" },
      defaultBilling: { label: "Shows first", group: "Content" },
      footnote: { label: "Footnote" },
      layout: { hint: "cards side by side, or one plan per row." },
      level: { label: "Heading level" },
    },
    presets: [
      {
        name: "SaaS",
        values: {
          plans: [
            { name: "Hobby", description: "For a personal site.", price: 0, features: ["1 site", "Community help", { text: "Custom domain", included: false }], cta: "Start free", href: "#" },
            { name: "Pro", description: "For freelancers and small teams.", price: 12, featuresIntro: "Everything in Hobby, plus", features: ["10 sites", "Custom domains", "Email help", "Analytics"], highlighted: true, href: "#" },
            { name: "Team", description: "For growing teams.", price: 29, perSeat: true, featuresIntro: "Everything in Pro, plus", features: ["Shared workspaces", "Roles", "Single sign-on"], href: "#" },
          ],
          footnote: "Prices in US dollars. Taxes may apply.",
        },
      },
      {
        name: "Agency",
        values: {
          currency: "GBP",
          locale: "en-GB",
          yearlyDiscount: 0,
          plans: [
            { name: "Starter site", description: "A one-page site in two weeks.", price: 1500, features: ["One page", "Copywriting", "Hosting set up"], cta: "Book a call", href: "#" },
            { name: "Full site", description: "Up to ten pages, with a blog.", price: 4800, features: ["Ten pages", "Blog", "Two rounds of changes"], highlighted: true, badge: "Best value", cta: "Book a call", href: "#" },
            { name: "Retainer", description: "Ongoing changes, each month.", price: "From £600", features: ["A day a week", "Priority support"], cta: "Talk to us", href: "#" },
          ],
          footnote: "One-off prices, not per month. VAT added.",
          labels: { perMonth: "" },
        },
      },
      {
        name: "Course",
        values: {
          currency: "EUR",
          locale: "de-DE",
          plans: [
            { name: "Self-paced", description: "All lessons, at your own speed.", price: 19, features: ["40 video lessons", "Exercises", { text: "Live sessions", included: false }], href: "#" },
            { name: "Cohort", description: "Six weeks with a group.", price: 49, was: 69, features: ["Everything in Self-paced", "Weekly live sessions", "Feedback on your work"], highlighted: true, href: "#" },
          ],
          footnote: "Cancel any time.",
        },
      },
    ],
  },
  "take-a-number": {
    fields: {
      next: { label: "Next number", hint: "The number printed when someone joins." },
      ticket: { label: "Number already taken", group: "Behaviour", hint: "Shows the ticket for someone already on the list." },
      locale: { label: "Number format", group: "Layout" },
    },
    presets: [
      { name: "Launch", values: { next: 1284 } },
      { name: "Beta", values: { next: 42, labels: { sign: "Join the beta", join: "Get my number" } } },
      { name: "Joined", values: { ticket: 1284 } },
    ],
  },
  "fortune-cookie": {
    fields: {
      message: { kind: "long" },
      policyHref: { label: "Cookie policy link", kind: "url" },
      categories: {
        label: "Purposes",
        item: "Purpose",
        fields: { id: { label: "ID" }, label: { label: "Name" }, description: { label: "What it is for" }, required: { label: "Always on", kind: "boolean" } },
        blank: { id: "", label: "", description: "" },
      },
      remember: { kind: "hidden" },
      position: { hint: "inline sits where you put it; the others float in a corner of the window." },
      readFor: { label: "Fortune shows for (ms)" },
    },
    presets: [
      { name: "Simple", values: { message: "We use cookies to see how the site is used.", policyHref: "#" } },
      { name: "Shop", values: { message: "We use cookies to keep your basket and to see what people like.", policyHref: "#", categories: [{ id: "necessary", label: "Necessary", description: "Your basket and sign-in.", required: true }, { id: "analytics", label: "Analytics", description: "Which pages are read." }, { id: "ads", label: "Advertising", description: "Ads on other sites." }] } },
    ],
  },
  "launch-button": {
    fields: { label: { label: "Button text" }, href: { label: "Link", kind: "url" }, cover: { label: "Safety cover" } },
    presets: [
      { name: "Deploy", values: { label: "Deploy" } },
      { name: "Launch", values: { label: "Launch", href: "#" } },
      { name: "No cover", values: { label: "Publish", cover: false } },
    ],
  },
  mailbox: {
    fields: { note: { label: "Note" }, privacyHref: { label: "Privacy policy link", kind: "url" }, subscribed: { label: "Show as subscribed", group: "Behaviour" } },
    presets: [
      { name: "Newsletter", values: { title: "Get the newsletter", note: "One email a month. No spam.", privacyHref: "#" } },
      { name: "Studio", values: { title: "Studio notes", note: "New work, twice a year." } },
      { name: "Waitlist", values: { title: "Hear when it opens", note: "One email when we launch.", labels: { subscribe: "Notify me" } } },
    ],
  },
  "filing-cabinet": {
    fields: {
      items: { label: "Questions", item: "Question", fields: { question: { label: "Question" }, answer: { label: "Answer", kind: "long" }, id: { kind: "hidden" } }, blank: { question: "", answer: "" } },
      defaultOpen: { label: "Open at the start", group: "Behaviour", hint: "Which question is open (0 is the first), or -1 for none." },
      single: { label: "One open at a time" },
      footer: { label: "Line under the list" },
      level: { label: "Heading level" },
    },
    presets: [
      {
        name: "Software",
        values: {
          items: [
            { question: "Is there a free plan?", answer: "Yes. One project is free for ever." },
            { question: "Can I cancel any time?", answer: "Yes. Cancel from your account; you keep access until the end of the month." },
            { question: "Do you offer refunds?", answer: "Within 14 days, no questions asked." },
          ],
          footer: "Still have questions? Write to hello@example.com.",
        },
      },
      {
        name: "Shop",
        values: {
          items: [
            { question: "How long does delivery take?", answer: "Two to four working days in the UK." },
            { question: "Can I return an order?", answer: "Yes, within 30 days. Returns are free." },
          ],
        },
      },
      {
        name: "Event",
        values: {
          items: [
            { question: "Is there step-free access?", answer: "Yes, through the side door on Mill Lane." },
            { question: "Can I bring a friend?", answer: "Each ticket is for one person. Tickets are still on sale." },
            { question: "Will talks be recorded?", answer: "Yes. Videos go online a week later." },
            { question: "Is food included?", answer: "Lunch and coffee are included." },
          ],
          defaultOpen: -1,
        },
      },
    ],
  },
  "folder-tabs": {
    fields: {
      tabs: { item: "Tab", fields: { label: { label: "Tab name" }, content: { label: "Content", kind: "long" }, value: { label: "Value", hint: "" } }, blank: { label: "New tab", content: "" } },
      defaultValue: { label: "Open at the start", hint: "The value (or name) of one tab." },
      label: { label: "Name for screen readers" },
    },
    presets: [
      { name: "Product", values: { tabs: [{ label: "Overview", content: "Everything you need to start, on one page." }, { label: "Features", content: "Forms, payments and a CMS, out of the box." }, { label: "Pricing", content: "Free for one project. Pro is $12 a month." }] } },
      { name: "Recipe", values: { tabs: [{ label: "Ingredients", content: "200 g flour, 2 eggs, 300 ml milk, a pinch of salt." }, { label: "Method", content: "Whisk, rest for 20 minutes, then fry in a hot pan." }] } },
    ],
  },
  "label-maker": {
    fields: { items: { label: "Features", item: "Label", fields: { label: { label: "Label" }, note: { label: "Note" } }, blank: { label: "", note: "" } } },
    presets: [
      { name: "Product", values: { items: [{ label: "One import each", note: "Your site only loads what you use" }, { label: "Real inputs", note: "Works in a plain form" }, { label: "Any colour", note: "One CSS variable" }] } },
      { name: "Café", values: { items: [{ label: "Fresh daily", note: "Baked at 6am" }, { label: "Oat milk", note: "At no extra cost" }] } },
    ],
  },
  "marquee-sign": {
    fields: { message: { label: "Message" }, note: { label: "Link text" }, href: { label: "Link", kind: "url" } },
    presets: [
      { name: "Release", values: { message: "Now showing: version 3", note: "See what's new", href: "#" } },
      { name: "Sale", values: { message: "Winter sale: 20% off everything", note: "Shop now", href: "#" } },
      { name: "Notice", values: { message: "We are closed on 25 and 26 December", note: "", href: "" } },
    ],
  },
  "cork-board": {
    fields: {
      notes: {
        label: "Testimonials",
        item: "Testimonial",
        fields: { quote: { label: "Quote", kind: "long" }, name: { label: "Name" }, role: { label: "Role" }, company: { label: "Company" }, avatar: { label: "Photo", kind: "image" }, rating: { label: "Stars (0 to 5)", kind: "number", min: 0, max: 5 }, href: { label: "Link to the source", kind: "url" } },
        blank: { quote: "", name: "" },
      },
      label: { label: "Name of the section", hint: "For screen readers; the page writes its own heading." },
      level: { label: "Heading level of names" },
    },
    presets: [
      {
        name: "Bakery",
        values: {
          notes: [
            { quote: "The sourdough is worth the queue. Every Saturday.", name: "Ana Ruiz", role: "Regular", rating: 5 },
            { quote: "Best cinnamon buns in town, and they remember my name.", name: "Joe Park", rating: 5 },
          ],
        },
      },
      { name: "Software", values: { layout: "single", notes: [{ quote: "We moved our whole team over in a week. Nobody wants to go back.", name: "Sam Okafor", role: "Founder", company: "Crumb", rating: 5 }] } },
    ],
  },
  logbook: {
    fields: {
      entries: { item: "Entry", fields: { date: { label: "Date" }, title: { label: "Title" }, items: { label: "Changes", item: "Change", kind: "strings" } }, blank: { date: "", title: "", items: [] } },
      fresh: { label: "Marked new", group: "Behaviour", hint: "How many of the newest entries get the New mark." },
      level: { label: "Heading level" },
    },
    presets: [
      { name: "App", values: { title: "Changelog", entries: [{ date: "30 Nov", title: "v3.0", items: ["New: a lamp for dark mode", "Faster search"] }, { date: "2 Nov", title: "v2.4", items: ["Fixed: dates in Safari"] }] } },
      { name: "Shop", values: { title: "What's new", entries: [{ date: "1 Dec", title: "Winter range", items: ["Wool socks are back", "Gift wrap at checkout"] }] } },
    ],
  },
  // ---------- Feedback and status ----------
  "back-soon-sign": {
    fields: {
      at: { label: "Back at", kind: "time", hint: "The time the clock hands show." },
      atLabel: { label: "Time as written", placeholder: "2:30 pm", hint: "How the time is written under the clock. Default: the time above." },
      note: { label: "Note" },
      level: { label: "Heading level" },
    },
    presets: [
      { name: "Shop", values: { at: "14:30", atLabel: "2:30 pm", note: "We are updating the shop." } },
      { name: "Lunch", values: { title: "Out to lunch", at: "13:00", atLabel: "1 pm", note: "Orders still go through." } },
      { name: "Upgrade", values: { title: "Back soon", at: "06:00", atLabel: "6 am UTC", note: "Moving to faster servers tonight." } },
    ],
  },
  "missing-poster": {
    fields: {
      message: { kind: "long" },
      path: { label: "Address that was asked for", placeholder: "/blog/2019/old-post" },
      links: { label: "Links", item: "Link", fields: { label: { label: "Text" }, href: { label: "Link", kind: "url" } }, blank: { label: "", href: "/" } },
      strips: { label: "Tear-off strips", group: "Layout" },
      level: { label: "Heading level" },
    },
    presets: [
      { name: "Blog", values: { path: "/blog/2019/old-post", links: [{ label: "Home", href: "#" }, { label: "All posts", href: "#" }] } },
      { name: "Shop", values: { title: "We can't find that page", message: "The product may be sold out or renamed.", links: [{ label: "Shop all", href: "#" }, { label: "Search", href: "#" }, { label: "Contact", href: "#" }] } },
    ],
  },
  clipboard: {
    fields: {
      items: { label: "Tasks", item: "Task", fields: { label: { label: "Task" }, note: { label: "Note" }, done: { label: "Done", kind: "boolean" } }, blank: { label: "", done: false } },
      readOnly: { label: "Read only", group: "Behaviour", hint: "Show the list without ticking." },
    },
    presets: [
      { name: "Onboarding", values: { title: "Getting started", items: [{ label: "Create your account", done: true }, { label: "Add a profile photo", done: true }, { label: "Connect your calendar", note: "Takes a minute" }, { label: "Invite a teammate" }] } },
      { name: "Moving", values: { title: "Moving house", items: [{ label: "Book the van", done: true }, { label: "Redirect post" }, { label: "Read the meters" }] } },
      { name: "All done", values: { title: "Launch", items: [{ label: "Write the post", done: true }, { label: "Send the email", done: true }] } },
    ],
  },
  "empty-box": {
    fields: {
      note: { label: "Note", kind: "long" },
      action: { label: "Button", fields: { label: { label: "Text" }, href: { label: "Link", kind: "url" }, onClick: { kind: "hidden" } } },
      level: { label: "Heading level" },
    },
    presets: [
      { name: "Orders", values: { title: "No orders yet", note: "When you buy something, it will show up here.", action: { label: "Start shopping", href: "#" } } },
      { name: "Inbox", values: { title: "Inbox zero", note: "Nothing waiting for you." } },
      { name: "Search", values: { title: "No results", note: "Try fewer words, or check the spelling.", action: { label: "Clear search", href: "#" } } },
    ],
  },
  "paper-plane": {
    fields: {
      message: { kind: "long" },
      open: { label: "Showing", group: "Behaviour" },
      kind: { label: "Kind" },
      action: { label: "Action", fields: { label: { label: "Text" }, href: { label: "Link", kind: "url" }, onClick: { kind: "hidden" } } },
      position: { hint: "inline stays where you put it; the others sit in a corner of the window." },
      duration: { label: "Closes after (ms)", hint: "0 keeps it open. With an action or an error it stays until closed." },
      urgency: { label: "Read out", group: "Advanced" },
    },
    presets: [
      { name: "Sent", values: { kind: "success", title: "Message sent", message: "We'll reply within a day.", action: { label: "View message", href: "#" } } },
      { name: "Undo", values: { kind: "info", message: "Moved to the bin.", action: { label: "Undo", href: "#" } } },
      { name: "Error", values: { kind: "error", title: "Payment failed", message: "Your card was declined. Try another card." } },
    ],
  },
  "tape-measure": {
    fields: { value: { label: "Value" }, max: { label: "Out of", group: "Content" } },
    presets: [
      { name: "Upload", values: { label: "Uploading photos", value: 64, max: 100 } },
      { name: "Profile", values: { label: "Profile complete", value: 3, max: 5 } },
      { name: "Done", values: { label: "Backup", value: 100, max: 100 } },
    ],
  },
  "metro-line": {
    fields: { steps: { item: "Step", kind: "strings" }, current: { label: "Current step", hint: "0 is the first." } },
    presets: [
      { name: "Checkout", values: { steps: ["Cart", "Delivery", "Payment", "Confirm"], current: 2 } },
      { name: "Sign up", values: { steps: ["Account", "Profile", "Done"], current: 0 } },
      { name: "Order", values: { steps: ["Ordered", "Packed", "Shipped", "Delivered"], current: 3 } },
    ],
  },
  "service-bell": {
    fields: { count: { label: "New", hint: "How many new notifications. 0 for none." }, max: { label: "Shown up to", hint: "Above it, the badge says 99+." } },
    presets: [
      { name: "A few", values: { count: 3 } },
      { name: "None", values: { count: 0 } },
      { name: "Lots", values: { count: 128 } },
    ],
  },
  hourglass: {
    fields: {
      progress: { label: "Progress (0 to 1)", group: "Content", hint: "Empty for a wait of unknown length; 0 to 1 to show how far." },
      duration: { label: "Turn every (seconds)" },
      caption: { label: "Show the word Loading", group: "Content" },
    },
    presets: [
      { name: "Waiting", values: { caption: true } },
      { name: "Half way", values: { progress: 0.5, caption: true } },
    ],
  },
  "circuit-breaker": {
    fields: { message: { kind: "long" }, status: { label: "State", group: "Content" }, level: { label: "Heading level" } },
    presets: [
      { name: "Orders", values: { message: "We couldn't load your orders." } },
      { name: "Retrying", values: { message: "We couldn't reach the server.", status: "retrying" } },
      { name: "Fixed", values: { title: "Back on", message: "Everything is working again.", status: "on" } },
    ],
  },
  "index-cards": {
    fields: {
      loading: { label: "Loading", group: "Content" },
      count: { label: "Blank cards", group: "Content", hint: "How many to show while loading. Default: as many as there are cards." },
      lines: { label: "Lines on each card" },
      media: { label: "Picture on each card" },
      cards: { item: "Card", fields: { title: { label: "Title" }, text: { label: "Text", kind: "long" } }, blank: { title: "", text: "" } },
    },
    presets: [
      { name: "Loading", values: { loading: true, count: 3 } },
      { name: "Loaded", values: { loading: false } },
      { name: "With pictures", values: { loading: true, media: true, count: 2 } },
    ],
  },
  "caution-barrier": {
    fields: { message: { kind: "long" }, open: { label: "Showing", group: "Behaviour" }, urgency: { label: "Read out", group: "Advanced" } },
    presets: [
      { name: "Maintenance", values: { title: "Scheduled maintenance", message: "Saturday 2–4am. Checkout will be paused." } },
      { name: "Slow", values: { title: "Heads up", message: "Payments are slow right now. We're on it." } },
      { name: "Outage", values: { title: "Sign-in is down", message: "We are fixing it. Your data is safe.", urgency: "assertive" } },
    ],
  },
  typewriter: {
    fields: { text: { kind: "long" }, speed: { label: "Letters per second" }, animate: { label: "Type it out" } },
    presets: [
      { name: "Order", values: { text: "Your order is on its way. It left the warehouse this morning and should reach you on Thursday." } },
      { name: "Welcome", values: { text: "Welcome back, Sam. You have two new messages." } },
      { name: "Quote", values: { text: "Make it work, make it right, make it fast.", speed: 18 } },
    ],
  },
  "walkie-talkie": {
    fields: { channel: { label: "Channel" }, active: { label: "Talking", group: "Behaviour", hint: "Shows it held down." } },
    presets: [
      { name: "Ready", values: { channel: "CH 07" } },
      { name: "Talking", values: { channel: "CH 07", active: true } },
      { name: "Support", values: { channel: "Help" } },
    ],
  },

  // ---------- AI apps ----------
  "radio-dial": {
    fields: {
      stations: { label: "Models", item: "Model", fields: optionFields, blank: { value: "", label: "", note: "" } },
      value: { label: "Chosen", hint: "The value of one model." },
    },
    presets: [
      { name: "Models", values: { label: "Model", stations: [{ value: "fast", label: "Fast", note: "Quick answers" }, { value: "balanced", label: "Balanced", note: "For most things" }, { value: "deep", label: "Deep", note: "Hard problems" }], value: "balanced" } },
      { name: "Tone", values: { label: "Tone", stations: [{ value: "plain", label: "Plain" }, { value: "friendly", label: "Friendly" }, { value: "formal", label: "Formal" }], value: "friendly" } },
    ],
  },
  "ticker-tape": {
    fields: { active: { label: "Thinking", group: "Content" }, status: { label: "What it is doing" } },
    presets: [
      { name: "Reading", values: { active: true, status: "Reading your file" } },
      { name: "Searching", values: { active: true, status: "Searching the web" } },
      { name: "Done", values: { active: false, status: "" } },
    ],
  },
  printout: {
    fields: { text: { label: "Answer", kind: "long" }, streaming: { label: "Still printing" }, label: { label: "Title" } },
    presets: [
      { name: "Plan", values: { text: "Here is a short plan for your launch.\n\nWeek one: write the post.\nWeek two: send it to ten people." } },
      { name: "Streaming", values: { text: "Looking at your numbers, the biggest", streaming: true } },
    ],
  },
  telegraph: {
    fields: {
      defaultValue: { label: "Starts with", kind: "long" },
      busy: { label: "Answer coming", group: "Content", hint: "The send button becomes Stop." },
      maxLength: { label: "Longest message" },
      maxRows: { label: "Grows up to (lines)" },
      toolbar: { kind: "hidden" },
    },
    presets: [
      { name: "Empty", values: {} },
      { name: "Typed", values: { defaultValue: "Summarise this thread in three points." } },
      { name: "Answering", values: { busy: true } },
    ],
  },
  "card-fan": {
    fields: { suggestions: { item: "Suggestion", kind: "strings" } },
    presets: [
      { name: "Assistant", values: { suggestions: ["Plan a week of dinners", "Explain this error", "Write a thank-you note"] } },
      { name: "Code", values: { suggestions: ["Review my pull request", "Write a test for this", "Why is it slow?"] } },
      { name: "Two", values: { suggestions: ["Summarise this page", "Translate to Spanish"] } },
    ],
  },
  // ---------- Shop and pay ----------
  "punch-card": {
    fields: { reward: { label: "Reward" }, total: { label: "Holes", group: "Content" }, value: { label: "Punched" }, readOnly: { label: "Read only", group: "Behaviour" } },
    presets: [
      { name: "Coffee", values: { title: "Ten coffees", reward: "The tenth one is on us", total: 10, value: 6 } },
      { name: "Haircut", values: { title: "Five cuts", reward: "The fifth is half price", total: 5, value: 2 } },
      { name: "Full", values: { title: "Ten coffees", reward: "The tenth one is on us", total: 10, value: 10 } },
    ],
  },
  "scratch-card": {
    fields: { prize: { label: "Prize" }, note: { label: "Note under the prize" }, revealed: { label: "Already scratched", group: "Behaviour" }, threshold: { label: "Scratch needed to reveal", hint: "How much of the foil to scratch off, from 0.2 to 0.9." } },
    presets: [
      { name: "Discount", values: { prize: "20% off", note: "Code SCRATCH at checkout" } },
      { name: "Shipping", values: { prize: "Free shipping", note: "On your next order" } },
      { name: "Revealed", values: { prize: "A free coffee", revealed: true } },
    ],
  },
  "price-tag": {
    fields: {
      label: { label: "Product" },
      price: { label: "Price", kind: "amount", placeholder: "48" },
      was: { label: "Old price", kind: "amount", placeholder: "64", hint: "Set it to show a sale." },
      currency: { label: "Currency sign" },
      note: { label: "Note" },
      href: { label: "Link", kind: "url" },
    },
    presets: [
      { name: "Sale", values: { label: "Linen shirt", price: 48, was: 64, note: "Free returns" } },
      { name: "Euro", values: { label: "Wool socks", price: "12", currency: "€", note: "Pack of two" } },
      { name: "Plain", values: { label: "Tote bag", price: 18 } },
    ],
  },
  receipt: {
    fields: {
      title: { label: "Shop name" },
      lines: { label: "Lines under the name", item: "Line", kind: "strings" },
      items: { item: "Item", fields: { label: { label: "Item" }, qty: { label: "Quantity", kind: "number", min: 1 }, price: { label: "Price each", kind: "amount" } }, blank: { label: "", qty: 1, price: 0 } },
      tax: { label: "Tax", step: 0.01 },
      total: { label: "Total (as written)", hint: "Leave empty to add up the items and tax." },
      currency: { label: "Currency sign" },
      footer: { label: "Last line" },
    },
    presets: [
      { name: "Café", values: { title: "Corner Shop", lines: ["14 Mill Lane", "Order 2041 · 09:12"], items: [{ label: "Flat white", qty: 2, price: 3.4 }, { label: "Almond croissant", price: 3.9 }], tax: 0.97 } },
      { name: "Online", values: { title: "Order 58213", lines: ["Paid by card"], items: [{ label: "Wool socks", qty: 3, price: 12 }, { label: "Delivery", price: 0 }], currency: "£", footer: "Thanks for your order" } },
    ],
  },
  coupon: {
    fields: { offer: { label: "Offer" }, code: { label: "Code" }, expires: { label: "Ends" }, cut: { label: "Already cut out", group: "Behaviour" } },
    presets: [
      { name: "Spring", values: { offer: "20% off", note: "Your first order", code: "SPRING20", expires: "Ends 30 April" } },
      { name: "Shipping", values: { offer: "Free shipping", note: "Orders over £40", code: "SHIPFREE" } },
      { name: "Gift", values: { offer: "£10 off", note: "A gift from us", code: "THANKYOU10", expires: "Ends 31 December" } },
    ],
  },
  "bank-card": {
    fields: {
      issuer: { label: "Card name" },
      number: { label: "Card number", hint: "The last four digits, or the whole number." },
      masked: { label: "Hide all but the last four", group: "Behaviour" },
      cvv: { label: "Security code" },
      expiry: { label: "Valid until" },
      flipped: { label: "Show the back", group: "Behaviour" },
    },
    presets: [
      { name: "Debit", values: { issuer: "Everyday", number: "4821", expiry: "08/29" } },
      { name: "Business", values: { issuer: "Business", number: "5402", expiry: "11/28" } },
      { name: "Back", values: { issuer: "Everyday", number: "4821", flipped: true } },
    ],
  },
  "piggy-bank": {
    fields: { label: { label: "Saving for" }, saved: { label: "Saved" }, goal: { label: "Goal", group: "Content" }, currency: { label: "Currency sign" }, step: { label: "Each deposit" } },
    presets: [
      { name: "Bike", values: { label: "New bike", saved: 120, goal: 400, currency: "£", step: 10 } },
      { name: "Holiday", values: { label: "Lisbon trip", saved: 640, goal: 900, currency: "€", step: 20 } },
      { name: "Done", values: { label: "Camera", saved: 300, goal: 300, currency: "$", step: 10 } },
    ],
  },
  "shopping-bag": {
    fields: { count: { label: "Items" }, label: { label: "Name" }, href: { label: "Link", kind: "url" } },
    presets: [
      { name: "Two items", values: { count: 2 } },
      { name: "Empty", values: { count: 0 } },
      { name: "Basket", values: { count: 14, label: "Basket" } },
    ],
  },

  // ---------- Events and travel ----------
  "local-time": {
    fields: {
      zone: { label: "Time zone" },
      label: { label: "Place", hint: "Default: the city of the time zone." },
      format: { label: "Clock" },
      note: { label: "Note" },
      caption: { label: "Heading" },
      at: { label: "Stop at a moment", kind: "datetime", group: "Advanced", hint: "Shows this moment instead of now; the clock stands still." },
    },
    presets: [
      { name: "Lisbon", values: { zone: "Europe/Lisbon" } },
      { name: "Tokyo", values: { zone: "Asia/Tokyo", format: "24h", note: "Replies within a day" } },
      { name: "New York", values: { zone: "America/New_York", caption: "Our office" } },
    ],
  },
  "admission-ticket": {
    fields: {
      title: { label: "Event" },
      date: { label: "Date" },
      time: { label: "Time" },
      place: { label: "Where" },
      seat: { label: "Seat" },
      number: { label: "Ticket number" },
      torn: { label: "Already torn", group: "Behaviour" },
    },
    presets: [
      { name: "Meetup", values: { title: "Spring Meetup", date: "12 April 2027", time: "18:30", place: "Hall B", seat: "C14" } },
      { name: "Concert", values: { title: "The Quiet Hours", date: "3 May 2027", time: "20:00", place: "Union Chapel", seat: "Stalls 22" } },
      { name: "Stub", values: { variant: "compact", title: "Spring Meetup", seat: "C14" } },
    ],
  },
  "name-badge": {
    fields: { name: { label: "First name" }, surname: { label: "Surname" }, event: { label: "Event" }, kind: { label: "Kind", hint: "Speaker, Attendee, Staff…" } },
    presets: [
      { name: "Speaker", values: { name: "Sam", surname: "Rivera", role: "Product designer", company: "Northwind", kind: "Speaker" } },
      { name: "Staff", values: { name: "Priya", surname: "Shah", role: "Volunteer", kind: "Staff", event: "Leeds JS 2027" } },
      { name: "Long name", values: { name: "Maximiliana", surname: "Featherstonehaugh-Smythe", role: "Head of platform engineering", company: "Northwind Logistics", kind: "Attendee" } },
    ],
  },
  "countdown-clock": {
    fields: {
      to: { label: "Counts down to", kind: "datetime" },
      caption: { label: "Heading" },
      units: { label: "Show", kind: "multi", options: ["days", "hours", "minutes", "seconds"], hint: "A unit left out rolls into the next: without days, 52 hours." },
      seconds: { kind: "hidden" },
      doneText: { label: "At zero, it says" },
    },
    presets: [
      { name: "Launch", values: { to: "2027-04-12T18:30:00Z", caption: "Doors open in" } },
      { name: "Sale ends", values: { to: "2027-01-01T00:00:00Z", caption: "Sale ends in", units: ["days", "hours", "minutes"], doneText: "The sale has ended" } },
      { name: "Hours only", values: { to: "2027-04-12T18:30:00Z", caption: "Starts in", units: ["hours", "minutes", "seconds"] } },
    ],
  },
  "schedule-board": {
    fields: {
      caption: { label: "Heading" },
      items: { label: "Sessions", item: "Session", fields: { time: { label: "Time", kind: "time" }, title: { label: "Session" }, place: { label: "Where" }, status: { label: "Status", hint: "done, now, next, late, or your own word." } }, blank: { time: "12:00", title: "" } },
    },
    presets: [
      { name: "Conference", values: { caption: "Main stage", items: [{ time: "09:30", title: "Doors and coffee", place: "Foyer", status: "done" }, { time: "10:00", title: "Opening talk", place: "Hall A", status: "now" }, { time: "11:15", title: "Designing for strangers", place: "Hall A" }] } },
      { name: "Wedding", values: { caption: "Saturday", items: [{ time: "14:00", title: "Ceremony", place: "The garden" }, { time: "15:30", title: "Drinks", place: "Terrace" }, { time: "18:00", title: "Dinner", place: "Barn" }] } },
    ],
  },
  "boarding-pass": {
    fields: {
      airline: { label: "Airline" },
      from: { label: "From (code)" },
      fromCity: { label: "From (city)" },
      to: { label: "To (code)" },
      toCity: { label: "To (city)" },
      flight: { label: "Flight" },
      passenger: { label: "Passenger" },
      date: { label: "Date" },
      departs: { label: "Departs" },
      boards: { label: "Boards" },
      gate: { label: "Gate" },
      seat: { label: "Seat" },
      cabin: { label: "Class" },
      code: { label: "Code on the stub", group: "Layout" },
      href: { label: "Link", kind: "url" },
    },
    presets: [
      { name: "Short flight", values: { airline: "Northwind Air", from: "LHR", fromCity: "London", to: "AMS", toCity: "Amsterdam", flight: "NW 112", passenger: "A. Traveller", date: "12 Apr", departs: "08:10", gate: "B12", seat: "14A" } },
      { name: "Long haul", values: { airline: "Northwind Air", from: "LIS", fromCity: "Lisbon", to: "NRT", toCity: "Tokyo", flight: "NW 1027", passenger: "A. Traveller", date: "12 Apr", departs: "21:40", boards: "21:05", gate: "C4", seat: "3K", cabin: "Business", code: "qr" } },
      { name: "Train", values: { airline: "Coastline Rail", from: "EDB", fromCity: "Edinburgh", to: "KGX", toCity: "London", flight: "1S12", passenger: "A. Traveller", date: "3 May", departs: "10:00", seat: "Coach C, 42", cabin: "Standard" } },
    ],
  },
  "passport-stamps": {
    fields: {
      stamps: { item: "Stamp", fields: { place: { label: "Place" }, date: { label: "Date", placeholder: "12 MAR 2026" }, kind: { label: "In or out", kind: "choice", options: ["in", "out"] } }, blank: { place: "", date: "" } },
      label: { label: "Name for screen readers" },
      pageNumber: { label: "Page number", group: "Layout" },
    },
    presets: [
      { name: "Travels", values: { stamps: [{ place: "Lisbon", date: "12 MAR 2026" }, { place: "Kyoto", date: "02 APR 2026" }, { place: "Oaxaca", date: "19 JUL 2026", kind: "out" }] } },
      { name: "One trip", values: { stamps: [{ place: "Reykjavík", date: "01 FEB 2027" }] } },
    ],
  },
  "map-pin": {
    fields: { place: { label: "Place" }, note: { label: "Note" }, href: { label: "Link", kind: "url", hint: "A link to directions, for example." }, x: { label: "Across (%)", group: "Layout" }, y: { label: "Down (%)", group: "Layout" } },
    presets: [
      { name: "Studio", values: { place: "Our studio", note: "14 Mill Lane · Mon–Fri" } },
      { name: "Café", values: { place: "The café", note: "Open from 7am", x: 30, y: 40 } },
      { name: "Event", values: { place: "Hall B", note: "Entrance on the side street", x: 70, y: 62 } },
    ],
  },

  // ---------- Data ----------
  "stats-plaque": {
    fields: { stats: { item: "Stat", fields: { label: { label: "Label" }, value: { label: "Number", kind: "amount" } }, blank: { label: "", value: 0 } } },
    presets: [
      { name: "Developer", values: { stats: [{ label: "Commits", value: 4812 }, { label: "Stars", value: "1.2k" }, { label: "Projects shipped", value: 18 }] } },
      { name: "Shop", values: { title: "This year", stats: [{ label: "Orders", value: 12480 }, { label: "Countries", value: 31 }] } },
    ],
  },
  "head-count": {
    fields: { count: { label: "Count" }, label: { label: "What is counted" }, digits: { label: "Wheels", group: "Layout" }, live: { label: "Live data", hint: "Only turn it on when the number is live: it shows a green dot and the word Live." } },
    presets: [
      { name: "Visitors", values: { count: 1284, label: "visitors" } },
      { name: "Signed up", values: { count: 312, label: "people on the list", digits: 4 } },
    ],
  },
  "badge-board": {
    fields: {
      badges: { item: "Badge", fields: { label: { label: "Name" }, icon: { label: "Icon", kind: "choice", options: ["star", "bolt", "flame", "leaf", "heart", "book", "check", "flag", "moon", "trophy", "rocket", "globe"] }, earned: { label: "Earned", kind: "boolean" }, color: { kind: "hidden" } }, blank: { label: "", icon: "star", earned: false } },
    },
    presets: [
      { name: "Course", values: { title: "Badges", badges: [{ label: "First lesson", icon: "book", earned: true }, { label: "Seven-day streak", icon: "flame", earned: true }, { label: "Night owl", icon: "moon" }, { label: "Finished", icon: "trophy" }] } },
      { name: "Game", values: { title: "Trophies", badges: [{ label: "First win", icon: "trophy", earned: true }, { label: "Speed run", icon: "bolt" }] } },
    ],
  },
  "achievement-medal": {
    fields: { note: { label: "Note" }, unlocked: { label: "Unlocked", group: "Content" }, icon: { label: "Icon" } },
    presets: [
      { name: "Streak", values: { title: "Seven-day streak", note: "Practised seven days in a row", icon: "flame", unlocked: true } },
      { name: "Locked", values: { title: "Night owl", note: "Finish a lesson after midnight", icon: "moon", unlocked: false } },
      { name: "Launch", values: { title: "First launch", note: "You shipped it", icon: "rocket", unlocked: true } },
    ],
  },
  "progress-jar": {
    fields: { value: { label: "Done" }, goal: { label: "Goal", group: "Content" } },
    presets: [
      { name: "Lessons", values: { label: "Lessons", value: 18, goal: 30 } },
      { name: "Books", values: { label: "Books this year", value: 7, goal: 24 } },
      { name: "Full", values: { label: "Lessons", value: 30, goal: 30 } },
    ],
  },
  gauge: {
    fields: { value: { label: "Value" }, unit: { label: "Unit" }, steps: { label: "Numbers on the dial", group: "Layout" }, mark: { label: "Red line at", hint: "A mark on the dial, such as a limit." } },
    presets: [
      { name: "Load", values: { label: "Load", value: 72, unit: "%", mark: 85 } },
      { name: "Speed", values: { label: "Speed", value: 42, min: 0, max: 120, unit: "km/h", steps: 6 } },
      { name: "Score", values: { label: "Score", value: 8, min: 0, max: 10, unit: "", steps: 5 } },
    ],
  },
  "flap-stats": {
    fields: { stats: { item: "Stat", fields: { label: { label: "Label" }, value: { label: "Number", kind: "amount" } }, blank: { label: "", value: 0 } }, locale: { label: "Number format", group: "Layout" } },
    presets: [
      { name: "Shop", values: { stats: [{ label: "Orders shipped", value: 12480 }, { label: "Uptime", value: "99.98%" }, { label: "Countries", value: 42 }] } },
      { name: "Event", values: { title: "So far", stats: [{ label: "Tickets sold", value: 860 }, { label: "Talks", value: 24 }] } },
    ],
  },
  "balance-scale": {
    fields: {
      left: { label: "Left pan", fields: { label: { label: "Label" }, value: { label: "Value", kind: "number", min: 0 }, display: { label: "Shown as" } } },
      right: { label: "Right pan", fields: { label: { label: "Label" }, value: { label: "Value", kind: "number", min: 0 }, display: { label: "Shown as" } } },
      maxTilt: { label: "Most tilt (degrees)", group: "Layout" },
    },
    presets: [
      { name: "Time saved", values: { title: "Time saved per week", left: { label: "By hand", value: 2, display: "2 h" }, right: { label: "With us", value: 9, display: "9 h" } } },
      { name: "Price", values: { title: "Cost per month", left: { label: "Them", value: 49, display: "$49" }, right: { label: "Us", value: 12, display: "$12" } } },
      { name: "Even", values: { title: "Votes", left: { label: "Tea", value: 50 }, right: { label: "Coffee", value: 50 } } },
    ],
  },
  "goal-thermometer": {
    fields: { value: { label: "Raised" }, goal: { label: "Goal", group: "Content" }, currency: { label: "Currency sign" } },
    presets: [
      { name: "Roof", values: { title: "New roof", value: 6200, goal: 10000 } },
      { name: "Almost", values: { title: "School trip", value: 1850, goal: 2000, currency: "£" } },
      { name: "Reached", values: { title: "Library books", value: 5000, goal: 5000, currency: "€" } },
    ],
  },

  // ---------- Music and media ----------
  "now-playing": {
    fields: { track: { label: "Song" }, artist: { label: "Artist" }, cover: { label: "Album cover" }, progress: { label: "Progress (0 to 1)" }, paused: { label: "Paused", group: "Content" }, href: { label: "Link", kind: "url" }, caption: { label: "Heading" } },
    presets: [
      { name: "Playing", values: { track: "Baby", artist: "Justin Bieber", cover: "/assets/now-playing-cover.png", progress: 0.62 } },
      { name: "Paused", values: { track: "Late Night", artist: "The Quiet Hours", progress: 0.3, paused: true } },
      { name: "Sidebar", values: { variant: "compact", track: "Sea Glass", artist: "Harbour Lights", cover: "/samples/sea.svg", progress: 0.45 } },
    ],
  },
  "polaroid-stack": {
    fields: { photos: { item: "Photo", fields: { caption: { label: "Caption" }, src: { label: "Picture", kind: "image" }, alt: { label: "Picture text" }, href: { label: "Link", kind: "url" } }, blank: { caption: "" } }, caption: { label: "Heading" } },
    presets: [
      { name: "Projects", values: { photos: [{ caption: "tiny-router", href: "https://example.com" }, { caption: "The weather app" }, { caption: "Recipe box" }] } },
      { name: "Holiday", values: { caption: "Summer", photos: [{ caption: "Sunset", src: "/samples/sunset.svg", alt: "An orange sunset over hills" }, { caption: "The sea", src: "/samples/sea.svg", alt: "A sailing boat at sea" }, { caption: "The woods", src: "/samples/forest.svg", alt: "Pine trees" }] } },
    ],
  },
  "record-player": {
    fields: { cover: { label: "Record label picture" }, progress: { label: "Progress (0 to 1)" }, playing: { label: "Playing", group: "Content" } },
    presets: [
      { name: "Late night", values: { title: "Late Night", artist: "The Quiet Hours", progress: 0.3 } },
      { name: "Playing", values: { title: "Sea Glass", artist: "Harbour Lights", cover: "/samples/sea.svg", progress: 0.55, playing: true } },
    ],
  },
  "film-strip": {
    fields: { frames: { item: "Frame", fields: { caption: { label: "Caption" }, src: { label: "Picture", kind: "image" }, href: { label: "Link", kind: "url" } }, blank: { caption: "" } }, label: { label: "Name for screen readers" } },
    presets: [
      { name: "Drawn", values: { frames: [{ caption: "Harbour at dawn" }, { caption: "Market day" }, { caption: "The long road" }] } },
      { name: "Pictures", values: { frames: [{ caption: "Sunset", src: "/samples/sunset.svg" }, { caption: "Sea", src: "/samples/sea.svg" }, { caption: "Forest", src: "/samples/forest.svg" }, { caption: "Night", src: "/samples/night.svg" }] } },
    ],
  },
  "slide-projector": {
    fields: { slides: { item: "Slide", fields: { caption: { label: "Caption" }, src: { label: "Picture", kind: "image" } }, blank: { caption: "" } }, defaultValue: { label: "First slide shown", hint: "0 is the first." } },
    presets: [
      { name: "Drawn", values: { slides: [{ caption: "Summer, 1974" }, { caption: "The lake house" }, { caption: "Grandma's garden" }] } },
      { name: "Pictures", values: { slides: [{ caption: "Sunset", src: "/samples/sunset.svg" }, { caption: "Sea", src: "/samples/sea.svg" }, { caption: "Night", src: "/samples/night.svg" }] } },
    ],
  },

  // ---------- About you ----------
  "status-card": {
    fields: { title: { label: "Project" }, note: { label: "Note" }, progress: { label: "Progress (%)", hint: "Empty for no bar." }, caption: { label: "Heading" }, columns: { label: "Letters across" }, rows: { label: "Rows", group: "Layout" } },
    presets: [
      { name: "Building", values: { title: "A CLI that names your variables", note: "Week 3 · on time", progress: 62 } },
      { name: "Writing", values: { caption: "Now writing", title: "A book about type", note: "Chapter 4 of 12", progress: 33 } },
    ],
  },
  "tech-stack": {
    fields: {
      groups: { label: "Rows", each: { item: "Key", fromString: "name", fields: { name: { label: "Tool" }, note: { label: "Note" }, wide: { label: "Wide key", kind: "boolean" }, href: { label: "Link", kind: "url" }, icon: { kind: "hidden" }, src: { kind: "hidden" } }, blank: "" } },
      items: { kind: "hidden" },
      columns: { label: "Keys across", group: "Layout" },
      logos: { label: "Logo colours", hint: "brand: each in its own colour. ink: all in one quiet colour." },
    },
    presets: [
      { name: "Frontend", values: { groups: { Languages: ["TypeScript", "JavaScript", "CSS"], Tools: ["React", "Next.js", "Vite", "Figma"] } } },
      { name: "Backend", values: { groups: { Languages: ["Go", "Python", "SQLite"], Tools: ["Docker", "Postgres", "Redis", "Linux"] } } },
    ],
  },
  "open-for-work": {
    fields: { open: { label: "Open", group: "Content" }, note: { label: "Note" }, href: { label: "Link", kind: "url" }, linkLabel: { label: "Link text" } },
    presets: [
      { name: "Freelance", values: { open: true, note: "Freelance, from January", href: "mailto:hello@example.com" } },
      { name: "Booked", values: { open: false, note: "Booked until March" } },
    ],
  },
  "currently-reading": {
    fields: {
      author: { label: "Author" },
      progress: { label: "Read (0 to 1)" },
      cover: { label: "Cover" },
      shelf: { label: "On the shelf", item: "Book", fields: { title: { label: "Title" }, author: { label: "Author" }, color: { kind: "hidden" } }, blank: { title: "", author: "" } },
      href: { label: "Link", kind: "url" },
      caption: { label: "Heading" },
    },
    presets: [
      { name: "Frankenstein", values: { title: "Frankenstein", author: "Mary Shelley", progress: 0.62, cover: "/assets/currently-reading-cover.jpg", shelf: [{ title: "Dracula", author: "Bram Stoker" }, { title: "The Time Machine", author: "H. G. Wells" }] } },
      { name: "No cover", values: { title: "Middlemarch", author: "George Eliot", progress: 0.2 } },
    ],
  },
  "contribution-almanac": {
    fields: {
      user: { label: "GitHub user", hint: "Loads that user's last year from a free public service. Or pass data from your code." },
      data: { kind: "hidden" },
      end: { label: "Last day", kind: "date", group: "Advanced" },
      months: { label: "Months", group: "Layout" },
      perRow: { label: "Months per row", group: "Layout" },
      href: { label: "Link", kind: "url" },
      unit: { label: "What is counted" },
      caption: { label: "Heading" },
    },
  },
  "calling-cards": {
    fields: { links: { item: "Card", fields: { label: { label: "Name" }, handle: { label: "Handle" }, href: { label: "Link", kind: "url" } }, blank: { label: "", handle: "", href: "" } }, caption: { label: "Heading" } },
    presets: [
      { name: "Developer", values: { links: [{ label: "GitHub", handle: "@ada", href: "https://github.com" }, { label: "Email", handle: "ada@example.com", href: "mailto:ada@example.com" }, { label: "Website", handle: "ada.example.com", href: "https://example.com" }] } },
      { name: "Artist", values: { links: [{ label: "Shop", handle: "shop.example.com", href: "https://example.com" }, { label: "Newsletter", handle: "Monthly", href: "https://example.com" }] } },
    ],
  },
  signature: {
    fields: { name: { label: "Name" }, note: { label: "Note" }, caption: { label: "Heading" }, path: { label: "Your own signature (SVG path)", kind: "long", group: "Advanced" }, viewBox: { label: "Its viewBox", group: "Advanced" } },
    presets: [
      { name: "Ada", values: { name: "Ada Lovelace", note: "London, 1843" } },
      { name: "Letter", values: { name: "Sam Rivera", caption: "Yours", note: "Founder, Northwind" } },
    ],
  },
  postcard: {
    fields: { place: { label: "Place" }, message: { label: "Message", kind: "long" }, email: { label: "Email" }, from: { label: "From" }, flipped: { label: "Show the back", group: "Behaviour" } },
    presets: [
      { name: "Lisbon", values: { place: "Lisbon", message: "Wish you were here. The wifi is fine and the custard tarts are better.", email: "ada@example.com", from: "Ada" } },
      { name: "Studio", values: { place: "the studio", message: "We'd love to hear about your project.", email: "hello@example.com", from: "The team" } },
    ],
  },
  "desk-setup": {
    fields: {
      items: { item: "Thing", fields: { kind: { label: "Drawing", kind: "choice", options: ["monitor", "laptop", "keyboard", "mouse", "mug", "plant", "lamp", "headphones", "notebook", "speaker"] }, label: { label: "Label" }, href: { label: "Link", kind: "url" } }, blank: { kind: "mug", label: "" } },
      caption: { label: "Heading" },
    },
    presets: [
      { name: "Developer", values: { items: [{ kind: "monitor", label: "27 inch, one cable" }, { kind: "keyboard", label: "Keychron K2" }, { kind: "mug", label: "Flat white" }] } },
      { name: "Writer", values: { items: [{ kind: "notebook", label: "A5, dotted" }, { kind: "lamp", label: "A lamp from a flea market" }, { kind: "plant", label: "A plant, still alive" }] } },
    ],
  },
  "visitors-book": {
    fields: { entries: { label: "Signatures", item: "Signature", fields: { name: { label: "Name" }, note: { label: "Note" }, date: { label: "Date", kind: "date" } }, blank: { name: "", note: "" } }, caption: { label: "Heading" } },
    presets: [
      { name: "Signed", values: { entries: [{ name: "Mina", note: "Came for the record. Stayed for the bird.", date: "2026-11-12" }, { name: "Tomás R.", note: "Flipped the sign twice.", date: "2026-11-09" }] } },
      { name: "Empty", values: { entries: [] } },
    ],
  },
};
