# Bragkit 2.0 plan

The brief is `EXPANSION.md`. The running record is `EXPANSION-LOG.md`. This file is the plan: the categories, every new component, the foundation changes and the build order. Written 28 Nov 2026.

## The position

> Bragkit: components that feel like real objects. For any site that wants to feel alive.

Every component is one real-world object with one signature moment. We do not make buttons, inputs, modals or chat bubbles. We make the ticket, the receipt, the door sign, the gauge: things a general UI kit will never have, that people put on a page because they are nice to touch.

## Categories

Nine categories. Each has a short slug (used in URLs: `/components/<slug>`), a plain name, and one line on who it is for.

| Slug | Name | Who it is for |
|---|---|---|
| `personal` | Personal | Portfolios, personal sites and link-in-bio pages. |
| `progress` | Progress and rewards | Learning apps, habit trackers, games and communities. |
| `events` | Events and tickets | Conferences, meetups, launches and waitlists. |
| `shop` | Shop and pay | Online shops, product pages, pricing pages and checkouts. |
| `travel` | Travel and places | Booking sites, travel blogs and location pages. |
| `messages` | Messages and feedback | Notifications, contact forms, ratings, and AI and chat apps. |
| `status` | Status and empty states | Any app: 404 pages, loading, maintenance, onboarding, empty lists. |
| `media` | Music and media | Players, podcasts, playlists and galleries. |
| `data` | Data and counters | Dashboards and the stats on a landing page. |

Changes from the seed list in the brief, and why:

- **Commerce and Payments and money are merged into Shop and pay.** They serve the same sites (a shop has a product page, a cart, a pricing table and a checkout), and pricing pages belong to both. One full category of seven reads better than two thin ones.
- **Six of the existing fifteen move out of Personal** into the category where a stranger would look for them: Now Playing and Polaroid Stack to Music and media, Stats Plaque and Head Count to Data and counters, Visitors' Book to Messages and feedback, Local Time to Travel and places. They were never only for portfolios. Personal keeps nine.
- Sleeping Glint (an empty state with our mascot) is left out: a stranger's site does not want our bird. The Empty Box does the same job.

## The new components

Numbers continue after the highest used number. 021 is retired, so new ones start at 022. Every one: default tone `plain` (neutral on a white or dark page), every UI word replaceable through props, `size` / `theme` / `tone` / `className` / `style` / `id`, a callback where the visitor does something.

### Progress and rewards

| No. | Name | Object | Signature moment | Key props |
|---|---|---|---|---|
| 022 | Punch Card | A paper loyalty card with a row of circles to punch | Click punches the next hole: the paper dot pops out and falls | `total`, `value`, `onChange`, `title`, `reward` |
| 023 | Badge Board | A felt board with enamel pins | Hover a pin and it wiggles on its post and shows its name; earned pins are enamel, unearned are pressed outlines | `badges: {label, icon, earned}[]` |
| 024 | Achievement Medal | A medal on a ribbon | When `unlocked` turns true the medal spins over on its ribbon and lands face up | `title`, `note`, `unlocked`, `icon` |
| 025 | Progress Jar | A glass jar filling with marbles | New marbles drop in and settle when the value rises | `value`, `goal`, `label` |
| 026 | Scratch Card | A scratch-off card with a silver panel | Scratch with the pointer (or press a button) to reveal the prize | `prize`, `note`, `onReveal`, `revealed` |

### Events and tickets

| No. | Name | Object | Signature moment | Key props |
|---|---|---|---|---|
| 027 | Admission Ticket | A paper ticket with a perforated stub | Drag the stub (or press a button) and it tears off along the perforation | `event`, `date`, `place`, `seat`, `number`, `onTear` |
| 028 | Name Badge | A badge in a clear sleeve on a lanyard | Swings on its lanyard when touched, and tilts toward the pointer | `name`, `role`, `company`, `event`, `kind` |
| 029 | Countdown Clock | A split-flap clock counting down | The digits flip every second | `to`, `labels`, `onComplete` |
| 030 | Schedule Board | A departures board of talks | Rows flip in, the current row has a lit lamp | `items: {time, title, place, status}[]` |
| 031 | RSVP Card | A printed invitation | Choosing an answer presses a rubber stamp onto the card | `title`, `date`, `value`, `onChange`, `options` |

### Shop and pay

| No. | Name | Object | Signature moment | Key props |
|---|---|---|---|---|
| 032 | Price Tag | A card tag on a string | Swings when touched; a sale price strikes through the old one | `price`, `was`, `label`, `href` |
| 033 | Receipt | A till receipt | Feeds out of the printer slot line by line when it comes into view | `items: {label, qty, price}[]`, `total`, `store`, `footer` |
| 034 | Coupon | A coupon with a dashed cut line | Press: scissors run along the dashed line, the coupon lifts and the code is copied | `code`, `offer`, `note`, `onCopy` |
| 035 | Bank Card | A payment card | Tilts toward the pointer with a moving sheen; flips to the back | `number`, `name`, `expiry`, `issuer`, `flipped` |
| 036 | Piggy Bank | A ceramic piggy bank | A coin drops into the slot and the pig bounces when the amount grows | `saved`, `goal`, `currency`, `onDeposit` |
| 037 | Shopping Bag | A paper shopping bag (a cart button) | Adding an item drops it into the bag, which bounces; the count tag swings | `count`, `label`, `href`, `onClick` |
| 038 | Menu Board | A felt letter board with white peg letters | Switching monthly/yearly makes the prices swap letter by letter | `plans: {name, monthly, yearly, note}[]`, `period`, `onChange` |

### Travel and places

| No. | Name | Object | Signature moment | Key props |
|---|---|---|---|---|
| 039 | Boarding Pass | A boarding pass with a stub | On hover a plane flies along the dotted line between the two airports | `from`, `to`, `date`, `flight`, `gate`, `seat`, `passenger` |
| 040 | Passport Stamps | An open passport page | Stamps press on one by one, a little crooked, with ink that is slightly uneven | `stamps: {place, date, kind}[]` |
| 041 | Luggage Tag | A leather luggage tag on a strap | Swings and flips over to show the address card | `name`, `from`, `to`, `note` |
| 042 | Map Pin | A push pin on a paper map on cork | Click: the pin drops in with a bounce and its label unfolds | `place`, `note`, `href` |

### Messages and feedback

| No. | Name | Object | Signature moment | Key props |
|---|---|---|---|---|
| 043 | Sticky Note | A sticky note (a toast) | It slaps onto the page with a curl; click to peel it off | `title`, `message`, `open`, `onClose` |
| 044 | Envelope | An envelope (a send button) | Sending slides the letter in, folds the flap shut and lands a postmark | `sent`, `label`, `sentLabel`, `onSend` |
| 045 | Typewriter | A sheet of paper in a typewriter | Text types out as the carriage moves; the bell rings at the end of a line (visually) | `text`, `speed`, `onComplete` |
| 046 | Rating Knob | A rotary knob with numbered detents | Drag or use the arrow keys: the knob turns and clicks into each step | `value`, `max`, `labels`, `onChange` |
| 047 | Walkie-Talkie | A walkie-talkie with a push-to-talk key | Press and hold: the key sinks, the lamp lights and the grille pulses | `onPressStart`, `onPressEnd`, `active`, `label` |

### Status and empty states

| No. | Name | Object | Signature moment | Key props |
|---|---|---|---|---|
| 048 | Back Soon Sign | A "back at" clock sign hanging on a door | The hands sweep round to the return time | `at`, `message` |
| 049 | Missing Poster (was Lost Tag) | A "missing" poster with tear-off strips (a 404) | A strip bends forward when pointed at; clicked, it tears off and its link opens | `title`, `message`, `path`, `links` |
| 050 | Kettle | A kettle on a ring (loading) | Steam rises while loading; when done it whistles: the spout cap flips up | `done`, `label`, `doneLabel` |
| 051 | Clipboard | An onboarding checklist on a clipboard | Ticking an item draws a pen check and strikes the line | `items: {label, done}[]`, `onChange`, `title` |
| 052 | Empty Box | An open cardboard box (an empty state) | On hover the flaps lift and settle | `title`, `note`, `action` |

### Music and media

| No. | Name | Object | Signature moment | Key props |
|---|---|---|---|---|
| 053 | Cassette | A cassette tape | Play: the reels turn and the tape moves from one reel to the other with the progress | `title`, `side`, `progress`, `playing`, `onToggle` |
| 054 | Record Player | A turntable | Play: the tonearm swings onto the record and the platter spins | `title`, `artist`, `playing`, `onToggle`, `cover` |
| 055 | Radio Dial | A radio tuning dial | Drag or arrow keys: the needle slides along the band to the next station | `stations: {label, frequency}[]`, `value`, `onChange` |
| 056 | Film Strip | A strip of film negatives | Drag to pull the strip through; the frame under the light lifts | `frames: {caption, src?, href?}[]` |

### Data and counters

| No. | Name | Object | Signature moment | Key props |
|---|---|---|---|---|
| 057 | Gauge | An analogue dial gauge | The needle swings to the value with a small overshoot | `value`, `min`, `max`, `label`, `unit` |
| 058 | Tally Counter | A hand-held clicker counter | Press the plunger: the wheels advance with a click | `value`, `onChange`, `label` |
| 059 | Flap Stats | A split-flap board of figures | Each figure flips to its value | `stats: {label, value}[]` |
| 060 | Balance Scale | A brass balance with two pans | The beam tips toward the heavier side and settles | `left: {label, value}`, `right: {label, value}` |
| 061 | Goal Thermometer | A fundraising thermometer board | The red line rises to the amount | `value`, `goal`, `label`, `currency` |

That is 40 new components, 55 in all.

Held back (ideas for later, see the log): Stock Shelf ("only 3 left"), Gift Card, Invoice, Seat Map, Wristband, Construction Barrier, Radio Knob for volume, Vote Board, XP Odometer, Trophy, Weather Window, Discord presence.

## Foundation changes

1. **Categories in the registry.** `meta.category` (one of the nine slugs) replaces `meta.wing`. `meta.useFor` lists real use cases ("Loyalty cards", "Habit streaks"). `categories` is exported from `bragkit/registry` with slug, name and line. A test checks that every component has a known category and that no category slug equals a component slug (both live under `/components/`).
2. **Match my brand.** Three variables carry across every component:
   - `--bk-accent`: the strong colour (already there as `--bk-a`).
   - `--bk-font-sans`: the font. The display font now falls back to it, so one font setting changes titles too. Archivo's wide cut only applies when the font has a width axis.
   - `--bk-radius`: the base corner radius (default `0.75em`). Each object rounds its corners by a share of it, so `--bk-radius: 0` makes everything square and `1.5em` makes everything soft. Paper objects keep small corners.
3. **Neutral by default.** New components default to `tone="plain"`. Existing components that default to a candy tone are checked on a plain white and a plain dark page; the ones that look out of place there move to `plain` (the site demos keep their candy tones through the example data).
4. **Replaceable words.** Every word a component shows that is not data comes from a prop with an English default. Components with several such words take a `labels` object. The existing fifteen get the same treatment (for example the Almanac's "Longest streak", Open For Work's "Come in", Head Count's "Count").
5. **Callbacks.** Every interactive component takes a controlled value and an `on…` callback, and also works uncontrolled.

## The website

- `/components`: all components grouped by category, with a filter row (count per category) and a search box (names, categories and use cases).
- `/components/<category>`: the category line and every component in it.
- `/components/<slug>`: the room page (preview, props panel, code, props table) plus a "Use it for" line and "Related components".
- `/theming`: "Make it match your site": pick an accent, a font and a corner radius; a set of components restyles live; the CSS to copy.
- Redirects: `/exhibits` to `/components`, `/exhibits/<slug>` to `/components/<slug>`.
- Landing page: the new message, a hero with objects from several categories, a categories section with two or three live examples each.
- Docs, nav, footer, README, meta tags and page titles updated.

## Status (29 Nov)

Built and reviewed (29): 022–025, 027–030, 032–035, 037, 039, 041–046, 049–054, 057, 058, 061. Every category has at least four.
The 11 left over (026 Scratch Card, 031 RSVP Card, 036 Piggy Bank, 038 Menu Board, 040 Passport Stamps, 047 Walkie-Talkie, 048 Back Soon Sign, 055 Radio Dial, 056 Film Strip, 059 Flap Stats, 060 Balance Scale) were built on 30 Nov as part of Bragkit 3.0. The categories in this file were regrouped then; the current ones are in `V3-PLAN.md`.
Size is now `--bk-scale` plus `variant` where the layout changes (see the log).

## Build order

1. Phase 1 fixes. Done 28 Nov (counters, dark switch, drawn sleeve, old CSS, npm readiness checked).
2. Foundation: categories, `--bk-radius`, display font fallback, labels on the existing fifteen.
3. Round one, one or two per category, so every category has content early: Punch Card, Admission Ticket, Receipt, Price Tag, Boarding Pass, Sticky Note, Envelope, Clipboard, Lost Tag, Cassette, Gauge, Tally Counter.
4. Website: categories on `/components`, category pages, redirects, then the landing page.
5. Round two, filling every category to four: Badge Board, Countdown Clock, Name Badge, Coupon, Bank Card, Menu Board, Passport Stamps, Map Pin, Typewriter, Rating Knob, Kettle, Empty Box, Record Player, Flap Stats, Achievement Medal.
6. The theming page and the docs.
7. Round three: everything else in the table, then the held-back list.
8. Update `CLAUDE.md`, `PLAN.md`, `COLLECTION.md` notes, README.

A category appears on the site once it holds four components. Until then its components are listed under All.
