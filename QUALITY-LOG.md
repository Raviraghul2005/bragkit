# Quality log

The running record of the honest quality pass (brief: `QUALITY.md`). If a session stops, the next one starts with: "Read QUALITY.md and QUALITY-LOG.md, then continue where you stopped."

Started 1 Dec 2026.

## Where things stand

See "Progress" at the bottom: what is done, what is next, in order.

---

## 0. Summary table (end of the first session, 1 Dec)

Colour score: 1 to 5 from the contrast check over the 12 test colours, light and dark (before: my checker on the old code; after: axe-core), plus a look at the screenshots: 5 means readable in every colour and only the right parts take the colour. 5-second test "after" was re-run only on the 13 components that changed shape. "Tests pass" means the unit tests and the shared browser checks (console, axe, five widths, reduced motion) in Chromium.

| Component | Job | Verdict | Parts added | 5-second test | Colour score | Tests pass |
|---|---|---|---|---|---|---|
| Now Playing | Now playing | Keep | – | pass → not re-tested | 5 → 5 | yes |
| Local Time | Local time | Keep | – | pass → not re-tested | 5 → 5 | yes |
| Status Card | Current project status | Keep | – | weak → not re-tested | 2 → 4 | yes |
| Tech Stack Keyboard | Tech stack | Keep | – | pass → not re-tested | 5 → 5 | yes |
| Open For Work | Availability badge | Keep | – | pass → not re-tested | 5 → 5 | yes |
| Currently Reading | Currently reading | Keep | – | pass → not re-tested | 1 → 4 | yes |
| Contribution Almanac | Contribution graph | Keep | – | pass → not re-tested | 5 → 5 | yes |
| Stats Plaque | Stats | Keep | – | pass → not re-tested | 1 → 4 | yes |
| Polaroid Stack | Project gallery | Keep | – | pass → not re-tested | 2 → 4 | yes |
| Calling Cards | Social links | Fix (not done yet) | – | weak → not re-tested | 5 → 5 | yes |
| Signature | Signature | Keep | – | weak → not re-tested | 1 → 4 | yes |
| Postcard | Contact card | Fix (not done yet) | – | weak → not re-tested | 5 → 5 | yes |
| Desk Setup | Uses list | Fix (not done yet) | – | weak → not re-tested | 5 → 5 | yes |
| Visitors' Book | Guestbook | Keep | – | pass → not re-tested | 1 → 4 | yes |
| Head Count | Visitor counter | Keep | – | pass → not re-tested | 2 → 4 | yes |
| Punch Card | Loyalty card | Keep | – | pass → not re-tested | 5 → 5 | yes |
| Badge Board | Achievements | Keep | – | pass → not re-tested | 2 → 4 | yes |
| Achievement Medal | Achievement badge | Keep | – | pass → not re-tested | 5 → 5 | yes |
| Progress Jar | Progress to a goal | Keep | – | weak → not re-tested | 5 → 5 | yes |
| Scratch Card | Prize reveal | Keep | – | pass → not re-tested | 1 → 4 | yes |
| Admission Ticket | Event ticket | Keep | – | pass → not re-tested | 1 → 4 | yes |
| Name Badge | Speaker or team card | Keep | – | weak → not re-tested | 1 → 4 | yes |
| Countdown Clock | Countdown timer | Keep | – | pass → not re-tested | 5 → 5 | yes |
| Schedule Board | Event schedule | Keep | – | pass → not re-tested | 2 → 4 | yes |
| RSVP Card | RSVP | Keep | – | pass → not re-tested | 1 → 4 | yes |
| Price Tag | Product price | Keep | – | pass → not re-tested | 1 → 4 | yes |
| Receipt | Order summary | Keep | – | pass → not re-tested | 1 → 4 | yes |
| Coupon | Coupon code | Keep | – | pass → not re-tested | 1 → 4 | yes |
| Bank Card | Payment card | Keep | – | weak → not re-tested | 2 → 4 | yes |
| Piggy Bank | Savings goal | Keep | – | pass → not re-tested | 5 → 5 | yes |
| Shopping Bag | Cart button | Keep | – | pass → not re-tested | 1 → 4 | yes |
| Menu Board | Pricing table | Rebuild | buttons, features, Most popular, saving, enterprise, per seat, currency, list layout | pass → pass | 3 → 5 | yes |
| Boarding Pass | Trip or booking | Keep | – | pass → not re-tested | 1 → 4 | yes |
| Passport Stamps | Places visited | Keep | – | weak → not re-tested | 1 → 4 | yes |
| Map Pin | Location | Keep | – | pass → not re-tested | 5 → 5 | yes |
| Envelope | Send button | Fix (not done yet) | – | weak → not re-tested | 5 → 5 | yes |
| Typewriter | Typing text | Keep | – | weak → not re-tested | 5 → 5 | yes |
| Walkie-Talkie | Push to talk | Keep | – | pass → not re-tested | 1 → 4 | yes |
| Back Soon Sign | Maintenance notice | Keep | – | pass → not re-tested | 1 → 4 | yes |
| Missing Poster | 404 page | Keep | – | pass → not re-tested | 2 → 4 | yes |
| Clipboard | Checklist | Keep | – | pass → not re-tested | 2 → 4 | yes |
| Empty Box | Empty state | Keep | – | pass → not re-tested | 2 → 4 | yes |
| Record Player | Audio player | Keep + merge | (Cassette merged in) | pass → not re-tested | 2 → 4 | yes |
| Radio Dial | Model picker | Keep | – | pass → not re-tested | 1 → 4 | yes |
| Film Strip | Image strip | Fix (not done yet) | – | pass → not re-tested | 1 → 4 | yes |
| Gauge | Gauge | Keep | – | pass → not re-tested | 5 → 5 | yes |
| Tally Counter | Number stepper | Rebuild | minus and plus, typing, keys, min/max/step, form field | weak → pass | 5 → 5 | yes |
| Flap Stats | Stats | Keep | – | pass → not re-tested | 2 → 4 | yes |
| Balance Scale | Comparison | Keep | – | weak → not re-tested | 2 → 4 | yes |
| Goal Thermometer | Fundraising goal | Keep | – | pass → not re-tested | 5 → 5 | yes |
| Pull Chain | Dark mode toggle | Fix (not done yet) | – | weak → not re-tested | 5 → 5 | yes |
| Combination Lock | One-time code input | Rebuild | boxes, label, hint, error, resend, letters, mask | weak → pass | 5 → 5 | yes |
| Rubber Stamp | Copy button | Fix (not done yet) | – | weak → not re-tested | 5 → 5 | yes |
| Take a Number | Waitlist signup | Fix (not done yet) | – | pass → not re-tested | 2 → 4 | yes |
| Fortune Cookie | Cookie banner | Fix | equal buttons, settings by purpose, remembered, positions | pass → pass | 5 → 5 | yes |
| Launch Button | Call to action button | Keep | – | pass → not re-tested | 5 → 5 | yes |
| Paper Plane | Toast | Fix + merge | icon by kind, action, auto-hide with pause, corners | pass → pass | 1 → 5 | yes |
| Light Switch | Switch | Keep | – | pass → not re-tested | 5 → 5 | yes |
| Fader | Slider | Keep | – | pass → not re-tested | 2 → 4 | yes |
| Preset Buttons | Radio choice | Keep | – | pass → not re-tested | 5 → 5 | yes |
| Gear Shift | Segmented control | Fix (not done yet) | – | pass → not re-tested | 2 → 4 | yes |
| Mail Slot | File upload | Rebuild | limits shown, file list, progress, remove, errors per file | pass → pass | 1 → 5 | yes |
| Rolodex | Select | Fix (not done yet) | – | weak → not re-tested | 1 → 4 | yes |
| Mailbox | Newsletter signup | Fix | privacy link, error on the field, accent button | pass → pass | 5 → 5 | yes |
| Filing Cabinet | FAQ | Rebuild | plain list, keys between questions, controlled, footer | pass → pass | 5 → 5 | yes |
| Tape Measure | Progress bar | Fix (not done yet) | – | pass → not re-tested | 1 → 4 | yes |
| Metro Line | Steps | Keep | – | pass → not re-tested | 5 → 5 | yes |
| Service Bell | Notification button | Fix (not done yet) | – | weak → not re-tested | 1 → 4 | yes |
| Ticker Tape | Thinking indicator | Fix (not done yet) | – | weak → not re-tested | 5 → 5 | yes |
| Printout | Streamed AI answer | Fix (not done yet) | – | weak → not re-tested | 1 → 4 | yes |
| Padlock | Password field | Keep | – | pass → not re-tested | 5 → 5 | yes |
| Wall Calendar | Date picker | Keep | – | pass → not re-tested | 1 → 4 | yes |
| Wax Seal | Like button | Keep | – | pass → not re-tested | 5 → 5 | yes |
| Folder Tabs | Tabs | Fix | neutral subtle finish | pass → pass | 1 → 5 | yes |
| Label Maker | Feature list | Fix (not done yet) | – | pass → not re-tested | 1 → 4 | yes |
| Marquee Sign | Announcement bar | Fix (not done yet) | – | pass → not re-tested | 1 → 4 | yes |
| Hourglass | Loading indicator | Keep + merge | (Kettle merged in) | pass → not re-tested | 5 → 5 | yes |
| Circuit Breaker | Error with retry | Fix (not done yet) | – | pass → not re-tested | 2 → 4 | yes |
| Telegraph | AI chat input | Rebuild | growing box, send inside, Stop, attach, toolbar, hint | weak → pass | 1 → 5 | yes |
| Magnifier | Search field | Fix | glass never covers the text | pass → pass | 5 → 5 | yes |
| Gift Tags | Tag input | Keep | – | pass → not re-tested | 5 → 5 | yes |
| Star Stickers | Star rating | Keep + merge | (Rating Knob merged in) | pass → not re-tested | 5 → 5 | yes |
| Cork Board | Testimonials | Fix | avatar, role and company, rating, single layout | pass → pass | 5 → 5 | yes |
| Card Fan | Prompt suggestions | Fix (not done yet) | – | pass → not re-tested | 1 → 4 | yes |
| Tick Box | Checkbox | Keep | – | pass → not re-tested | 5 → 5 | yes |
| Logbook | Changelog | Keep | – | pass → not re-tested | 1 → 4 | yes |
| Index Cards | Skeleton loading | Fix | recognisable skeleton, picture block, lines | fail → weak | 5 → 5 | yes |
| Caution Barrier | Alert banner | Fix (not done yet) | – | pass → not re-tested | 5 → 5 | yes |
| Slide Projector | Carousel | Keep | – | pass → not re-tested | 5 → 5 | yes |

Merged or retired: Vending Machine, Sticky Note, Kettle, Cassette, Rating Knob (merged), Luggage Tag (retired). See section 4.

## 1. Audit table (written before fixing anything)

5-second test: every default component screenshotted alone (`qa/audit-before/`), renamed to a random id, and shown to fresh agents with no context in batches of 12, asked "What is this? What is it for? What would you click?". Raw answers: `qa/five-second-raw.txt`, matched to components in `qa/five-second-before.md`.
Result codes: **pass** (right job, sure), **weak** (right job, unsure), **fail** (wrong job or no idea).

Verdicts: **Keep** (polish only), **Fix** (missing parts or real problems), **Rebuild** (object-first: rebuild convention-first, object becomes the finish), **Merge** (too similar to another), **Retire**.

| Component | Job | Missing must-haves (against its checklist below) | 5-sec | Verdict |
|---|---|---|---|---|
| Menu Board | Pricing | Buttons per plan, feature list, "Most popular", saving on the yearly switch, side-by-side cards; built-in "PRICING" heading; all caps; dark wood frame | pass | **Rebuild** (reference) |
| Vending Machine | Pricing | Plans cannot be compared: only the chosen plan's features show; two clicks to choose | pass | **Merge** into Menu Board |
| Filing Cabinet | FAQ | Tiny text at scale 1; whole cabinet painted in the accent; no question list look | pass | **Rebuild** |
| Folder Tabs | Tabs | Tab labels tiny (7px) at scale 1; panel looks like a folder, not a page section | pass | **Fix** |
| Paper Plane | Toast | Icon by type, action button, pause on hover, corner placement / stacking guidance | pass | **Fix** |
| Sticky Note | Toast | Same job as Paper Plane | pass | **Merge** into Paper Plane |
| Combination Lock | Code input | Box per digit look (reads as a padlock), error message, resend | weak | **Rebuild** |
| Tally Counter | Number stepper | No visible minus and plus buttons; reads as a lock | weak | **Rebuild** |
| Telegraph | Chat input | Send button (a lever is not read as send), growing box, Enter to send hint, attach, stop | weak | **Rebuild** |
| Mail Slot | File upload | Big green door; limits not shown before choosing; file list with progress and remove | pass | **Rebuild** |
| Envelope | Send / submit button | Reads as a picture, not a button | weak | **Fix** |
| Light Switch | Switch | Fine | pass | Keep |
| Pull Chain | Dark mode toggle | Visible "Dark mode" label (it is decoration at a glance) | weak | Fix |
| Tick Box | Checkbox | Fine | pass | Keep |
| Fader | Slider | Fine; whole fader dark | pass | Keep |
| Preset Buttons | Radio choice | Fine | pass | Keep |
| Gear Shift | Segmented control | Large dark panel for a two-way choice | pass | Fix |
| Rating Knob | Rating | Same job as Star Stickers; a knob is not how people rate | pass | **Merge** into Star Stickers |
| Star Stickers | Star rating | Half stars, read-only display with count | pass | Keep |
| Radio Dial | Model picker | Model description visible (it is), options readable | pass | Keep |
| Rolodex | Select | Does not read as a select: no list, no arrow | weak | **Fix** |
| Padlock | Password + strength | Fine | pass | Keep |
| Wall Calendar | Date picker | Fine as an inline calendar | pass | Keep |
| Wax Seal | Like button | Fine | pass | Keep |
| Magnifier | Search | The lens covers the typed text | pass | **Fix** |
| Gift Tags | Tag input | Fine | pass | Keep |
| RSVP Card | Event reply | Fine | pass | Keep |
| Rubber Stamp | Copy button | The stamp floats apart from the code box | weak | Fix |
| Take a Number | Waitlist signup | Machine is huge for an inline form; privacy line | pass | Fix |
| Mailbox | Newsletter signup | Privacy line, error state; mailbox painted all over | pass | Fix |
| Fortune Cookie | Cookie consent | Settings / manage choices; remember the choice; banner placement | pass | Fix |
| Launch Button | Call to action | Reads as a toy; fine for launch pages only | pass | Keep |
| Cork Board | Testimonials | Avatar, role and company layout, rating; heavy cork frame | pass | Fix |
| Label Maker | Feature list | Icon per feature; all-caps dark labels | pass | Fix |
| Logbook | Changelog | Fine | pass | Keep |
| Marquee Sign | Announcement bar | A bar, not a sign; heavy red frame | pass | Fix |
| Tape Measure | Progress bar | Body painted in the accent | pass | Fix |
| Metro Line | Steps | Fine | pass | Keep |
| Service Bell | Notification count | Ambiguous (cart? help?) | weak | Fix |
| Hourglass | Loading | Fine | pass | Keep |
| Kettle | Loading | Same job as Hourglass | weak | **Merge** into Hourglass |
| Circuit Breaker | Error with retry | Retry button in words too | pass | Fix |
| Index Cards | Skeleton loading | Not recognised at all | **fail** | **Fix** |
| Caution Barrier | Alert banner | Heavy hazard stripes for a notice | pass | Fix |
| Clipboard | Checklist | Fine | pass | Keep |
| Empty Box | Empty state | Fine | pass | Keep |
| Missing Poster | 404 | Fine | pass | Keep |
| Back Soon Sign | Maintenance | Fine | pass | Keep |
| Ticker Tape | AI "thinking" | Dome reads as a dartboard | weak | Fix |
| Printout | Streamed AI answer | All-mono green-bar paper is hard to read | weak | Fix |
| Typewriter | Typing text | Fine | weak | Keep |
| Card Fan | Prompt suggestions | Cards cut off each other's text | pass | Fix |
| Walkie-Talkie | Push to talk | Fine | pass | Keep |
| Price Tag | Product price | Fine | pass | Keep |
| Receipt | Order summary | Fine | pass | Keep |
| Coupon | Discount code | Fine | pass | Keep |
| Bank Card | Card display | Fine | weak | Keep |
| Piggy Bank | Savings goal | Fine | pass | Keep |
| Shopping Bag | Cart button | Fine | pass | Keep |
| Punch Card | Loyalty card | Fine | pass | Keep |
| Scratch Card | Promo reveal | Fine | pass | Keep |
| Local Time | Your local time | Fine | pass | Keep |
| Admission Ticket | Event ticket | Fine | pass | Keep |
| Name Badge | Speaker / team card | Fine as a team card | weak | Keep |
| Countdown Clock | Countdown | Fine | pass | Keep |
| Schedule Board | Event agenda | Fine | pass | Keep |
| Boarding Pass | Trip / booking | Fine | pass | Keep |
| Passport Stamps | Places visited | Fine | weak | Keep |
| Luggage Tag | (none found) | No job a real site has: not a trip card (Boarding Pass), not a contact card (Postcard) | weak | **Retire** |
| Map Pin | Location | Fine | pass | Keep |
| Stats Plaque | Key numbers | Fine | pass | Keep |
| Head Count | Visitor counter | Fine | pass | Keep |
| Badge Board | Achievements | Fine | pass | Keep |
| Achievement Medal | One achievement | Fine | pass | Keep |
| Progress Jar | Progress to a goal | Fine | weak | Keep |
| Gauge | Meter | Fine | pass | Keep |
| Flap Stats | Key numbers | Fine | pass | Keep |
| Balance Scale | Before / after comparison | Fine | weak | Keep |
| Goal Thermometer | Fundraising goal | Donate button slot | pass | Keep |
| Now Playing | Listening now | Fine | pass | Keep |
| Polaroid Stack | Projects | Fine | pass | Keep |
| Cassette | Audio player | Same job as Record Player | pass | **Merge** into Record Player |
| Record Player | Audio player | Fine | pass | Keep |
| Film Strip | Gallery strip | Captions tiny | pass | Fix |
| Slide Projector | Carousel | Fine | pass | Keep |
| Status Card | What I'm building | All caps flap letters are slow to read | weak | Keep |
| Tech Stack | Tools I use | Fine | pass | Keep |
| Open For Work | Availability | Fine | pass | Keep |
| Currently Reading | Reading now | Fine | pass | Keep |
| Contribution Almanac | Activity graph | Fine | pass | Keep |
| Calling Cards | Social links | Only the top link visible; reads as one card | weak | Fix |
| Signature | Sign-off | Fine for a blog sign-off | weak | Keep |
| Postcard | Contact card | "Where you are and how to reach you": the contact part is hidden on the back | weak | Fix |
| Desk Setup | Uses page | Icons with no names; reads as decoration | weak | Fix |
| Visitors' Book | Guestbook | Fine | pass | Keep |

Totals: 6 Rebuild (Menu Board, Filing Cabinet, Combination Lock, Tally Counter, Telegraph, Mail Slot), 5 Merge, 1 Retire, about 25 Fix, the rest Keep. One clear 5-second failure (Index Cards), 24 weak.

### The colour problem, in one look (before)

`qa/colour-before/` holds every component in the 12 test colours, light and dark (24 full pages). Main problems, the same across components:

1. **Whole objects painted in the accent.** Filing Cabinet, Mailbox, Take a Number, Vending Machine, Tape Measure: the whole body takes `--bk-accent`, so yellow becomes a toy, near-white loses its shape (white mailbox on a white page), brown becomes mud. Real objects are not one colour all over.
2. **The accent used as text on light paper.** Paper Plane's title, Vending Machine's ticks, Menu Board's featured plan: yellow, lime, cyan and near-white become unreadable (well under 4.5:1). Near-white text disappears.
3. **No text colour chosen for painted surfaces.** Buttons and badges keep white or black text whatever the paint, so yellow and near-white buttons carry white text.
4. **Near-black disappears in the dark theme**, and near-white in the light theme: no edge or outline.
5. **Very bright colours look neon** (lime, cyan, pink at full chroma on large areas).

Per colour: red, blue, violet, green: fine on big areas, fine as text. Orange, pink: borderline as text. Yellow, lime, cyan: fail as text, garish on big areas. Brown: muddy on big areas, fine as text. Near-black: vanishes in dark. Near-white: vanishes in light, fails as text everywhere.

---

## 2. Research: what real websites do, per job

Sources read this session (web search, 1 Dec 2026): Smashing Magazine's pricing page guide; Figma's pricing page best practices; Replo's review of 25 SaaS pricing pages (18 marked one plan, 16 of them second from the right; 18 showed yearly first); Better Launch's 20 pricing pages (Linear, Stripe, Carrd…); Kompassify, Curio, Wolfpixel and Growigami pricing anatomies; Twilio and Cloud Four on one-time-code inputs; the `input-otp` library (used by shadcn/ui); Chrome's Modern Web Guidance on toasts; accessibility.build on accessible toasts (WCAG 2.2.1); CNIL's formal notice on cookie banners, the EDPB's 2023 cookie banner report, the UK ICO's 2025 guidance; Eleken, Figr, Filestack and uxpatterns.dev on file upload; Cloudscape's prompt input and Vercel's AI Elements prompt input; EmbedSocial and uisections (197 real testimonial sections); MailerLite and involve.me on signup forms; and, as the reference for controls, the WAI-ARIA Authoring Practices patterns and the component lists of shadcn/ui, Radix, Headless UI, HeroUI and Tailwind UI. Portfolio pieces: the "now playing" widgets on developer portfolios (Henry Desroches, dev.to write-ups), /uses pages, GitHub's contribution graph.

The checklists below are what nearly every good example has. Where one is my judgment rather than a source, it says so.

### Landing page

**Pricing** (Stripe, Linear, Vercel, Notion, Figma, Raycast, Framer, GitHub, shadcn blocks, Tailwind UI)
- Must have: plan cards side by side (stacked on a phone); plan name; price with currency and period; one line on who it is for; feature list with ticks; one button per plan; one plan marked "Most popular" (usually the middle one), visibly, not just by colour; monthly / yearly switch with the saving written on the yearly side ("Save 20%").
- Often has: an enterprise plan with "Contact sales" instead of a price; per-seat price ("per user / month"); the old price struck through; "billed yearly as $96" under the yearly price; a free plan; a footnote (taxes, trial); features inherited from the plan before ("Everything in Hobby, plus").
- Mistakes: no button; the recommended plan only coloured; a saving you have to work out; hiding what is billed; making the free plan look broken; all-caps body.
- On a page: its own section under a heading the site writes; 960–1200px wide with three cards; each card 280–380px wide, 420–560px tall.

**FAQ** (Stripe, Linear, Vercel, Notion, shadcn Accordion, Radix, Headless UI Disclosure)
- Must have: a list of questions in plain text, a chevron or plus, click to expand, answer below the question, keyboard (Enter / Space, tab order), one or many open, links allowed inside answers.
- Often has: first item open, "Still have questions? Contact us" line, categories.
- Mistakes: tiny text, answers that push the page in a jump, all questions open.
- On a page: a section 640–800px wide, often two columns on desktop.

**Testimonials** (Linear, Vercel, Raycast, Framer, 197 sections on uisections)
- Must have: the quote; the person's name; role and company; an avatar (photo or initials); grid of cards or a single featured quote.
- Often has: star rating, company logo, source ("via X"), a featured larger card.
- Mistakes: anonymous quotes, auto-scrolling carousels, splitting the quote from the name.
- On a page: a grid of 3 columns, cards 280–360px wide.

**Newsletter signup** (Stripe Press, Vercel, Substack embeds, MailerLite guidance)
- Must have: one email field with a visible label or placeholder, one button, a success state that replaces the form, an error state on the field, a privacy line ("No spam. Unsubscribe any time.").
- Often has: a one-line promise of what you get and how often, a count of readers (only if true).
- Mistakes: asking for more than the email, losing the typed email on an error.
- On a page: inline in a footer or a section, 360–520px wide.

**Waitlist signup**: as newsletter, plus a position in line or a "you're on the list" confirmation, and often a referral link.

**Cookie consent** (CNIL, EDPB, ICO)
- Must have: short text saying what cookies do, a link to the policy, Accept and Reject equally easy (same size, same weight, same screen), a way to choose by purpose (Settings), the choice remembered, no cookies set before the choice.
- Often has: a settings panel with toggles by purpose (necessary always on).
- Mistakes: Reject as a link, Accept twice, closing with an X that means accept.
- On a page: a bar at the bottom or a card in a bottom corner, 320–420px for a card.

**Tabs** (WAI-ARIA tabs, shadcn, Radix)
- Must have: a tab row, the active tab clearly marked, arrow keys move between tabs, Home / End, panels linked to tabs.
- Mistakes: tiny labels, tabs that look like buttons that navigate away.

**Feature list**: icon, short title, one or two lines; a grid of 2–3 columns.

**Changelog**: date, version, a title per release, a list of changes, optional tags (New, Fixed).

**Announcement bar**: one line across the top of the page, a link, a close button; 40–48px tall.

**Call to action**: one primary button with a short verb ("Start free"), sometimes a secondary link.

### Forms and input

**Code / OTP input** (input-otp, Twilio, Cloud Four, Stripe, GitHub)
- Must have: one box per character; one real input underneath with `autocomplete="one-time-code"` and `inputmode="numeric"`; paste the whole code; typing moves to the next box; backspace goes back; an error state with a message; a label saying where the code was sent.
- Often has: letters as well as digits; a "Resend code" link; auto-submit when complete; a separator in the middle (123 456).
- On a page: centred in a narrow form, 280–360px.

**File upload** (GitHub, Vercel, Notion, Linear, Uploadcare, Filestack)
- Must have: click to choose and drag and drop; accepted types and size limit shown before choosing; a list of chosen files with name, size and remove; progress per file; errors per file with the reason.
- Often has: image thumbnails, "or paste", retry.
- Mistakes: limits shown only after failure, clearing files on a form error.

**Select**: a closed button showing the value and an arrow, a list of options, arrow keys and type-ahead, Escape closes.

**Search**: an input with a magnifier icon, placeholder, clear button, Enter searches; the typed text is never covered.

**Tag input**: tags as chips with a remove button, type and Enter adds, Backspace removes the last.

**Date picker**: an inline month grid or an input with a popover; today marked, selected day clear, arrows for months, min and max, locale.

**Password + strength**: field with show/hide, a strength meter with words, the rules.

**Star rating**: 5 stars, hover preview, keyboard arrows, read-only display with a count.

**Copy button**: the text in a code box, a copy button beside it, "Copied" for a moment.

**Like button**: heart and count, pressed state.

**Send button**: a button with a verb, a loading and a sent state.

### Controls

**Switch** (WAI-ARIA switch, shadcn): label beside it, clear on/off, Space toggles, form value. **Checkbox**: box, label, description, indeterminate. **Slider**: track, thumb, value, min/max, steps, arrows and Page keys. **Radio / segmented choice**: options in a row, one active, arrow keys. **Number stepper** (shadcn, Stripe quantity, Shopify cart): a minus button, the number, a plus button, min and max, typing allowed. **Dark mode toggle**: a sun / moon icon or a switch, labelled for screen readers.

### Feedback and status

**Toast** (Sonner, Radix Toast, Chrome guidance)
- Must have: corner position, icon by kind (success, error, info), a title and a short message, a close button, auto-hide that pauses on hover and focus, no timer when it carries an action or an error, `role="status"` (or `alert` for errors), no focus stealing.
- Often has: an action button ("Undo"), stacking of several.

**Progress bar**: a thin track, the fill, the value as a number, a label. **Steps**: numbered steps, done / current / next. **Loading**: a small spinner or bar, an optional label. **Skeleton**: grey blocks in the shape of the content, a shimmer, replaced by the content. **Empty state**: an illustration, a title, one line, one action. **Error with retry**: what went wrong, a Retry button. **Alert banner**: an icon, a title, a message, close. **404**: says the page is gone, links home. **Notification count**: a bell icon button with a red count badge.

### AI apps

**Chat input** (ChatGPT, Claude, Cloudscape, AI Elements): a text box that grows, a send button inside it (an arrow), Enter sends, Shift+Enter new line, disabled while sending with a stop button, optional attach and model picker. **Thinking**: a small animated line ("Thinking…"), the step it is on. **Streamed answer**: readable body text that appears as it streams, a copy button. **Suggestions**: 3–4 short cards or chips you click to fill the box. **Model picker**: the model name and a one-line description. **Push to talk**: a microphone button you hold, a listening state.

### Shop, events, data, media, personal (portfolio)

These are less fixed by convention, so the shape follows the real object they show on real sites: a price with an old price; a receipt with lines and a total; a coupon with a code and a copy button; a cart button with a count; a ticket with date, place and seat; a boarding pass with from / to, flight, gate, seat and a barcode; a countdown in days, hours, minutes, seconds; an agenda of times and titles; a stat row of big numbers with labels; a progress to goal with "x of y". On developer portfolios (from real ones): "now playing" is a small card with cover, title, artist and a progress line; "local time" is the time, city and a note; availability is a one-line badge with a link to contact; "currently reading" is a cover, title, author and progress; a "uses" page is a list of named items with links; social links are a row of named links; a contribution graph is GitHub's grid.

---

## 3. Decisions

- **Order of work.** The brief asks for every phase on every component. That is about 90 components times seven phases; it will not all fit in one session. I am doing it in this order, so the work that helps every component lands first: (1) this audit; (2) the shared colour system and the `finish` prop in the base, which fixes the colour problems above in every component at once; (3) the pricing rebuild, done completely, as the reference; (4) the other rebuilds and merges, most common jobs first; (5) the fixes; (6) the test setup across all; (7) the website. Each component's line in the progress list says how far it has got.
- **Merges keep one object.** A merge cannot keep two different objects inside one component without making a muddle, so the kept component takes the job and the other one moves to `packages/bragkit/src/retired/` with its code. The merged one's best idea is carried over where it fits.

---

## 4. Component reports

### Menu Board (pricing) — rebuilt, the reference. Vending Machine merged into it.

- **Before** (`qa/pricing/before-menu-board.png`): a dark felt board in an oak frame with "PRICING" at the top, three menu lines with dotted leaders, no buttons, no features, the recommended plan only yellow, no saving on yearly, all caps. Vending Machine (`qa/pricing/before-vending-machine.png`) showed one plan's features at a time, behind two clicks.
- **After** (`qa/pricing/after-subtle-light.png`, `after-subtle-yearly.png`, `after-full-light.png`): plan cards side by side (stacked under ~31em), name, one line on who it is for, price with currency and period, "Billed yearly as $115.20", the old monthly price struck through on yearly, a button per plan (painted on the recommended plan, outlined on the others), "Most popular" badge, feature list with ticks and "Everything in Hobby, plus", features left out shown with a dash and struck through, a monthly / yearly switch with "Save 20%" worked out from the plans, an enterprise plan ("Custom", Contact sales), per-seat prices, notes, a footnote. No built-in heading.
- **Options from the job**: `plans` (id, name, description, price as a number or words, yearlyPrice, was, perSeat, features with included: false, featuresIntro, cta, href, highlighted, badge, note), `currency` + `locale` (Intl), `yearlyDiscount`, `billing` / `defaultBilling` / `onBillingChange`, `onSelect(id, billing, plan)`, `layout` (cards / list), `footnote`, `level`, `finish`, `labels` (13 words). Removed: `title` (sites write their own heading), `period`, string prices with a currency typed in.
- **The object** is the finish. Subtle: the prices are peg letters that are pulled off and pushed back in when you switch period, and the badge is a little striped letter-board tag. Full: the plans are paper menu cards pinned with brass pins to black felt in an oak frame, each price on its own strip of felt in white letters.
- **Colour**: painted = the recommended plan's outline, badge and button, the saving; material = felt, oak, paper; tinted = ticks and the saving's wash. Contrast check: 0 failures in 26 cases (12 colours + default, light and dark), both finishes. Colour score 5 (before: 2; 4 cases failed, and the board ignored the colour except for one line).
- **Tests**: anatomy (every must-have part rendered with no props), yearly maths and struck price, own yearly price and the saving, money in USD / EUR de-DE / INR en-IN, enterprise plan, per seat, notes, features left out, the switch hidden at 0%, every word through labels (German), unsafe links, heading level, layout, finish, 1 and 20 plans. 17 tests.
- **5-second test after**: pass, sure: "A three-column pricing table … plus a Monthly/Yearly toggle"; would click Get started on the highlighted Pro plan, or flip the toggle to see the 20% saving. (Before: pass on the job, but there was nothing to click.)
- **Side by side** with Linear's and Vercel's pricing rebuilt plainly: same parts in the same places; ours adds the struck monthly price and the yearly total under it, which Linear leaves out. A developer would pick it for a SaaS page.
- **Merge**: Vending Machine moved to `packages/bragkit/src/retired/` (see its README); `/components/vending-machine` redirects here; the Build a page demo and the hero now use Menu Board.

### Filing Cabinet (FAQ) — rebuilt

- **Before**: a whole steel cabinet painted in the accent (a yellow cabinet in yellow), questions on small cards, tiny at scale 1; drawers only.
- **After** (`qa/after/filing-cabinet-subtle.png`, `-full.png`, `-yellow-dark.png`): subtle is the list every FAQ uses — questions in plain text with hairlines between them, a chevron on the right, the answer below. The object is in the details: the chevron sits in a small steel drawer pull that turns and takes the accent when open, and the answer slides out from under its question like a drawer. Full keeps the cabinet, now in steel (warmed by a little of the accent), with the accent only on the card holder's edge and the folder tab.
- **Options**: `items` (question, answer as any content, id), `defaultOpen` (index or list), `open` (controlled), `single`, `onToggle(index, open, id)`, `footer` ("Still have questions?"), `level`, `finish`. Up / Down / Home / End move between questions (the accordion pattern).
- **Colour**: 0 contrast failures in 26 cases, both finishes. Score 5 (before 1: the whole body took the colour).
- **Tests**: 10 unit tests (pattern, closed start, several open, controlled, links in answers and footer, 1 and 20 questions).

### Combination Lock (code input) — rebuilt

- **Before**: a padlock with six rollers in a dark window, no visible label, no error text, no resend; testers read it as "a padlock with dials", unsure.
- **After** (`qa/after/combination-lock-subtle.png`, `-wrong.png`, `-full-open.png`): a labelled row of boxes, one per character, with a gap in the middle for 6 and 8, a hint line, the current box ringed with a blinking caret, an error under the row (role alert, aria-invalid, described by), "Code accepted" when right, and a Resend code button that counts down. The object: each digit rolls into its box like a lock roller, and a small padlock by the label springs open when the code is right. Full is the bike lock.
- **Options**: `length`, `charset` (digits / letters / both, capitals, the right phone keyboard), `mask`, `description`, `error`, `status`, `onComplete`, `onResend` + `resendDelay`, `split`, `name`, `required`, `disabled`, `finish`, `labels` (5). The old `label` prop still works but is now `labels.label`.
- **Bug found by the real-person test and fixed**: after a wrong code the row was re-mounted to replay the shake, which threw away keyboard focus, so Backspace did nothing. The shake now restarts without re-mounting.
- **Colour**: 0 contrast failures in 26 cases, both finishes. Score 5 (before 3).
- **Tests**: 14 unit, 6 real-person (type box by box, paste "12 34-56", wrong code then Backspace and fix, letters ignored, resend waits, value in a plain form).

### Tally Counter (number stepper) — rebuilt

- **Before**: a round chrome clicker with a plunger and a reset knob; it only counted up, had no visible minus or plus, and was not a form field. Testers read it as "a counter or a code lock", unsure.
- **After** (`qa/after/tally-counter-subtle.png`, `-full.png`): the stepper every shop uses — a label, a minus button, the number, a plus button, the unit after it. You can type a number; Up / Down, Page Up / Down, Home, End work; min, max and step hold; the buttons switch off at the ends. The object: the digits roll on number wheels when they change. Full is the chrome clicker: a window of cream wheels with leading zeros, steel keys, and a plunger that clicks down on every press.
- **Options**: `value` / `defaultValue` / `onChange`, `min`, `max`, `step`, `label`, `unit`, `reset`, `digits` (full), `name`, `required`, `disabled`, forwarded ref, `finish`, `labels`. Removed: counting past the last wheel back to 0 (a stepper stops at max); `noReset` still works.
- **Colour**: 0 contrast failures, both finishes. Score 5 (before 4).
- **Tests**: 12 unit, 3 real-person (plus and minus stop at the ends, typing and keys clamp to max, value in a plain form).

### Telegraph (AI chat input) — rebuilt

- **Before**: a buff telegram form with a telegraph key beside it; testers saw "a text box with an odd lever, probably send", unsure. No growing box, no stop, no attach.
- **After** (`qa/after/telegraph-subtle.png`, `-full.png`): the prompt box of an AI app — a rounded box that grows as you type up to `maxRows`, a round painted send button with an arrow inside it, Enter sends and Shift + Enter makes a new line (shown as a hint under the box), Stop while `busy`, an optional attach button, a `toolbar` slot for a model picker, a count near `maxLength`. The object: sending taps the message out in dots and dashes along the bottom edge. Full is the telegram form with the telegraph key as the send button.
- **Options**: `busy`, `onStop`, `onAttach`, `toolbar`, `maxRows`, `maxLength`, `autoFocus` added to `value` / `defaultValue` / `onChange` / `onSend` / `name` / `disabled` / `required`; `labels` (7).
- **Bug found by the real-person test and fixed**: `onAttach` was called with the click event; it is now called with nothing.
- **Colour**: 0 contrast failures, both finishes. Score 5 (before 3).
- **Tests**: 10 unit, 3 real-person (Shift + Enter grows the box, Enter sends the two lines and clears; busy blocks sending and Stop calls onStop; attach).

### Mail Slot (file upload) — rebuilt

- **Before**: a big green front door with a letterbox; limits not shown before choosing; one file's name in a status line; no list, progress or remove.
- **After** (`qa/after/mail-slot-subtle.png`, `-full.png`): a dashed drop area ("Drop files here, or choose files") with the limits worked out from `accept`, `maxSize` and `maxFiles` ("Images, PDF, up to 5 MB each") shown before choosing; a list of files with an icon, name, size, a progress bar, "Uploaded", and a remove button; files turned away are listed with the reason (wrong type, too large, too many). The object: a small chrome letterbox at the top of the drop area whose flap lifts when a file is over it and swings in as a letter slides through. Full is the painted front door.
- **Options**: `accept`, `multiple`, `maxSize`, `maxFiles`, `hint`, `files` (your uploads with progress / error / done), `onFiles`, `onChange`, `onRemove`, `name`, `required`, `disabled`, ref, `finish`, `labels` (13). The real input is kept in step with the list, so a plain form sends exactly the listed files.
- **Colour**: 0 contrast failures, both finishes (the flap's engraving was 4.36:1 and was darkened). Score 5 (before 2: the whole door took the colour and the status line failed).
- **Tests**: 10 unit, 4 real-person (limits shown, choose two and remove one, wrong type and too large explained, drop a file, the form sends only what is listed).

### Merges and the retirement (1 Dec)

Moved to `packages/bragkit/src/retired/` with their code (see its README), taken out of the exports, the registry and the stylesheet; their pages redirect to the component that does the job. Numbers never reused.

| Component | Now | Why |
|---|---|---|
| Vending Machine (066) | merged into Menu Board | A pricing table must let visitors compare plans side by side. |
| Sticky Note (043) | merged into Paper Plane | Both were toasts. Its action button and staying until closed moved into Paper Plane. |
| Kettle (050) | merged into Hourglass | Both were loading indicators; the hourglass reads as loading at a glance. |
| Cassette (053) | merged into Record Player | Both were audio players with play and pause. |
| Rating Knob (046) | merged into Star Stickers | People rate with stars; a knob has to be learnt. |
| Luggage Tag (041) | retired | No job a real site has: a trip is a Boarding Pass, a contact card is a Postcard. |

95 components became 89.

### Paper Plane (toast) — fixed, with Sticky Note merged in

- **Before**: a cream note with a coloured edge, no icon, no action, staying forever by default; the title took the accent and failed contrast in 5 light colours and every dark one.
- **After** (`qa/after/paper-plane-subtle.png`, `-full-error.png`): a toast card with an icon by `kind` (info, success, warning, error), title, message, an optional `action` (Undo, View: a button or a link), a close button; it closes itself after 5 seconds and pauses while pointed at or focused; one with an action or an error stays until closed (WCAG 2.2.1); errors are read at once (role alert); `position` fixes it to a corner. It never takes focus. The plane still flies in and the note unfolds; the folds stay faintly in the paper. Full is cream writing paper with the folds pressed in and a painted edge.
- **Colour**: 0 contrast failures, both finishes. Score 5 (before 2).
- **Tests**: 10 unit, 3 real-person (closes by itself but waits while pointed at; a toast with Undo stays and closes with Dismiss; does not take focus).
- **Left**: stacking several toasts needs a container; today each toast with a position sits in the same corner. Noted for later.

The contrast checker was improved again: on layered paper (fold lines over a colour) it now samples only the solid layers. The six rebuilds were re-checked with it: all still 0 failures.

### Colour pass across all components (1 Dec)

After the shared colour system, my contrast checker found 20 of 89 components still failing somewhere (52 of 95 before). The causes, and the fix for each kind:
- **Fixed text colours on painted parts** (Record Player label, Circuit Breaker flag, Walkie-Talkie key, Label Maker tape, Bank Card, Currently Reading spine, Boarding Pass band): now `--bk-on-paint`, which is dark or light by contrast.
- **Accent words mixed by hand** (Take a Number sign, Logbook versions, Radio Dial station, Status Card percent, Passport stamps): now the shared readable colours (`--bk-a-print` on paper, `--bk-a-text` on the room).
- **Faint small labels** (Logbook dates, Wall Calendar weekdays, Folder Tabs, Passport header, Polaroid caption in dark): darkened to 4.5:1.
- **Surface marked wrong** (Card Fan's cards are paper in both themes): marked light.

A second opinion from axe-core (`scripts/qa-axe-contrast.mjs`, which reads real backgrounds) over all 89 components in the 12 colours and the default, light and dark: after these fixes, only Cork Board remains (being fixed as the testimonials component). Eight components my checker flagged (Tape Measure, Printout, Coupon, Clipboard and others) are its misreads of layered backgrounds; axe passes them, and so does looking.

### Cork Board (testimonials) — fixed

- **Before**: notes on coloured papers in a heavy cork frame; name and one line, no avatar, no company, no rating; each note a tab stop with nothing to do.
- **After** (`qa/after/cork-board-subtle.png`, `-full.png`): cards in as many columns as fit, each with an optional star rating (read as "4 out of 5"), the quote, a photo or initials, the name (a link to the source with `href`), role and company. `layout="single"` shows one large featured quote. The object: each card hangs from a coloured push pin and lifts off it when pointed at. Full keeps the papers, the tilt and the cork board. Cards are no longer tab stops.
- **Options**: `notes` (quote, name, role, company, avatar, rating, href), `layout`, `level`, `label`, `finish`.
- **Colour**: axe finds no contrast problems in 13 colours, light and dark. The faint text axe reported before was my test page's own caption style leaking onto the component's captions; fixed in the test page.
- **Tests**: 10 unit.

### Fortune Cookie (cookie banner) — fixed

- **Before**: a card with a big cookie, Decline (outlined) and Accept (filled black): not equally prominent; no settings by purpose; the choice not remembered; placed by hand.
- **After** (`qa/after/fortune-cookie-subtle.png`, `-settings.png`, `-full.png`): the message and policy link, Decline and Accept as identical buttons side by side (the browser test checks they are the same size), Settings opening a switch per purpose (necessary always on, analytics, marketing, or your own), Save choices. The choice is saved under `remember` and the banner shows nothing next time; `readConsent(key)` reads it for your scripts. `position` puts it in a bottom bar or corner. The object: a small fortune cookie beside the words that cracks on any choice, and the fortune replaces the message. Full makes the cookie the centrepiece with the paper slip.
- **Options**: `categories`, `remember`, `position`, `onChoice(accepted, choices)`, `onDone`, `readFor`, `policyHref`, `finish`, `labels` (10).
- **Colour**: no axe contrast problems. Score 5 (before 4).
- **Tests**: 9 unit, 3 real-person (equal buttons, settings by purpose, remembered across a reload).

### Mailbox (newsletter signup) — fixed

- **Before**: a big mailbox on a post above the form; a black button whatever the brand; no privacy link; the error not tied to the field.
- **After** (`qa/after/mailbox-subtle.png`, `-full.png`): a signup row — title (optional: pass an empty title to drop it), email field, a button in the accent, a line on what you send with a link to your privacy policy (`privacyHref`), a success message, and an error tied to the field (aria-invalid, described by) that keeps what was typed. The browser's own check stops a wrong address before anything is sent. The object: a small mailbox by the title whose flag swings up when you subscribe; full is the whole mailbox on its post.
- **Colour**: no axe contrast problems. The mailbox is painted steel in the accent (slate blue by default); the button uses the shared paint, so its words are readable in every colour.
- **Tests**: 7 unit, 2 real-person (subscribe and see the flag; a wrong address is stopped).

### Folder Tabs (tabs) — fixed

- The "tiny labels" in the audit were a screenshot-scaling effect: the labels are 13px. The real problem was the look: yellow manila paper on a stranger's site.
- **After** (`qa/after/folder-tabs-subtle.png`): subtle uses the site's surfaces and keeps the folder-tab shape: the active tab joins its panel like the front folder, with a line of the accent along its top; the others sit behind in a soft grey. Full keeps the manila folders. Arrow keys, Home and End were already right (the tablist pattern).
- **Colour**: no axe contrast problems.

### Magnifier (search) and Index Cards (skeleton) — fixed

- **Magnifier**: the lens lay over the last letters you typed. Subtle now shows the glass as the search icon at the left of the field; as you type it glides along to sit just after your words, so it never covers them (`qa/after/magnifier-subtle.png`). Full keeps the big lens that shows the last letters larger.
- **Index Cards** (the one clear 5-second failure: "two blank lined notebook pages, no idea"): subtle is now the skeleton every site uses — plain cards, clear grey blocks with a shimmer, optional picture block (`media`) and line count (`lines`) — with one red rule along the top as the index-card detail (`qa/after/index-cards-subtle.png`). Full keeps the ruled cards with pencil lines.
- **Colour**: no axe contrast problems.

### Website: component pages and search (1 Dec)

- Every component now has a **job** in plain words ("Pricing table", "One-time code input", "Cookie banner") and **search words** ("otp, verification code, pin"). Search matches every word you type against them, so "code input", "pricing", "upload" and "toggle" find the right component. Cards in the list show the job under the name.
- Each page shows the job under the title, "Use it for", and (for the rebuilt and fixed components) "Don't use it for" with what to use instead.
- The playground has a **finish** switch (Subtle / Full) for every component, **colour presets** (Default, Ink, Ocean, Forest, Sunset, Berry, Gold) and a **free colour picker**; arrays (plans, items, notes) get a **list editor** with a field per key, add and remove rows; single objects (an action, the words) get plain fields. The copied code always includes the chosen finish and colour (`style={{ "--bk-accent": … }}`).
- Not done yet: per-component hand-tuned presets (one shared set for now); a "states side by side" strip (empty, loading, error, disabled); written accessibility notes per page; 2–3 real-page examples per component (the existing "On a page" view shows one plain sample site).

### End-to-end tests (set up 1 Dec)

`npm run test:e2e` runs Playwright on Chromium, Firefox and WebKit against `/qa/e2e/<slug>`, a test bench that shows one component, writes every callback it calls into a list, and (with `form=1`) puts it in a plain form and writes out what the form submits. `npm run test:visual` compares screenshots (Chromium). `e2e/every-component.spec.ts` checks every component: no console errors or warnings, no serious or critical axe problems in light and dark, no sideways scroll at 320, 390, 768, 1280 and 1920 wide, and still visible with reduced motion. Each component's own spec is the real-person script (`e2e/menu-board.spec.ts`: switch to yearly, see the saving, choose Pro, `onSelect` gets "pro" and "yearly"; the same by keyboard; screen-reader names; long German words at 320px; right to left).

First run of the shared checks (Chromium): 735 passed, 17 failed.
- Fixed: the site's own `Permissions-Policy` header named an obsolete feature (`interest-cohort`), so Chromium warned on every page. Removed.
- Fixed: 9 components (Bank Card, Circuit Breaker, Coupon, Cassette, Luggage Tag, Open For Work, Postcard, Shopping Bag, Admission Ticket) had a screen-reader name that did not contain the words shown on them (WCAG 2.5.3, "label in name"). Each is now named by what it shows, with the action ("Turn the card over", "Tear off the stub") added as hidden text. Cassette and Luggage Tag are being merged / retired, so they were left.
- Not a component bug: 5 signup components were wrapped by the bench in a second form. The bench now adds a form only when a test asks.
- Firefox and WebKit cannot start on this Windows machine (Playwright reports "spawn UNKNOWN": the system blocks the downloaded browsers). They run in CI (`.github/workflows/test.yml`, Ubuntu). Locally, Chromium only.
- Later fixed: Polaroid Stack's caption (in the colour pass); Balance Scale and Card Fan no longer scroll sideways at 320px; the code input's boxes now shrink to fit 288px; the upload's file input is named by its drop-area title.
- Second full Chromium run (after the rebuilds, merges and fixes): 741 checks, all passing except one network blip that passes on a re-run. The bench's side padding is now 16px, matching the rule "fits 288px on a 320px phone".

## Progress

1. Audit, research, anatomy: done 1 Dec.
2. Shared colour system, `finish` prop, `/qa/colours`, contrast checker: done 1 Dec. (The checker was improved after the "before" run: striped backgrounds are now read by their main colour. `qa/contrast-before.json` is the run before that change, so a few "before" failures on striped surfaces may be false.)
3. Menu Board (pricing) rebuilt; Vending Machine merged: done 1 Dec.
4. End-to-end setup, label-in-name fixes in 7 components: done 1 Dec.
5. Filing Cabinet (FAQ) rebuilt: done 1 Dec.
6. GitHub Actions workflow (unit + e2e on three browsers): done 1 Dec.
7. Combination Lock (code input) rebuilt: done 1 Dec.
8. Tally Counter (number stepper) rebuilt: done 1 Dec.
9. Telegraph (AI chat input) rebuilt: done 1 Dec.
10. Mail Slot (file upload) rebuilt: done 1 Dec. All six rebuilds are done.
11. Merges (5) and the retirement (1); Paper Plane fixed as the toast: done 1 Dec.
12. Colour pass: every component passes axe contrast in 13 colours, light and dark: done 1 Dec.
13. Cork Board (testimonials) fixed: done 1 Dec.
14. Fortune Cookie (cookie banner) fixed: done 1 Dec.
15. Mailbox (newsletter) fixed: done 1 Dec.
16. Folder Tabs (tabs) fixed: done 1 Dec.
17. Magnifier (search) and Index Cards (skeleton) fixed: done 1 Dec.
18. All shared end-to-end checks pass in Chromium for all 89 components: done 1 Dec.
19. Website: job names and search words, finish switch, colour presets and picker, list editor: done 1 Dec.
20. 5-second test after on the 13 changed components: 12 pass (sure), Index Cards right but unsure (was a fail). `qa/five-second-after.md`. Colour after: `qa/colour-after/` (48 sheets, both finishes), `qa/compare-yellow-before.png` / `-after.png`. Summary table at the top. CLAUDE.md (the top rule), PLAN.md and README updated: done 1 Dec.

## What is left, in priority order

1. **Fix list, not done yet** (19, the right idea with real problems): Take a Number (the machine is huge for an inline form; make a compact signup with the ticket as the moment), Rolodex (does not read as a select: add the closed button with an arrow), Service Bell (ambiguous: a bell icon button with a count), Rubber Stamp (stamp apart from the code box), Envelope (reads as a picture, not a button), Gear Shift (big dark panel for a two-way choice), Pull Chain (no visible label), Label Maker (all-caps dark labels; add icons), Marquee Sign and Caution Barrier (heavy frames for a one-line bar), Tape Measure (whole body painted), Circuit Breaker (a Retry button in words too), Ticker Tape (dome read as a dartboard), Printout (all-mono green paper is hard to read), Card Fan (cards cover each other's text), Film Strip (tiny captions), Calling Cards (only the top link shows), Postcard (contact details hidden on the back), Desk Setup (icons without names).
2. **A `finish="full"` look for the components that were kept as they are.** They take the prop (it sets `data-finish` and shallower shadows in subtle), but most do not yet look different in full. The six rebuilds and seven fixes have real subtle and full finishes.
3. **Website, the rest of section 7**: hand-tuned colour presets per component (one shared set today), a states strip (empty, loading, error, disabled), accessibility notes per page, gzipped size per page (the numbers are in `npm run sizes`), and 2–3 real-page examples per component. Redo the Build a page demo as a believable product page (it already uses the subtle finish, the new pricing table and the cookie banner).
4. **Tests**: real-person scripts for the other interactive components (13 have one); visual snapshots for all (only pricing has a `@visual` test, and its snapshots are not yet recorded: run `npm run test:visual:update` once); a React 18 run and a Vite test app; a React Hook Form test for each control. Firefox and WebKit run in CI only (they do not start on this machine).
5. **Toast stacking**: several Paper Plane toasts in one corner overlap; add a stack container.
6. **Re-record the launch clips** of the components whose look changed (pricing, FAQ, code lock, cookie banner, toast). (The Vending Machine clip script was removed; its old clip files stay in `launch-media/`, which is not in the package.)
