# Bragkit 3.0 plan

The brief is `V3.md`, the running record `V3-LOG.md`. This is the plan: the categories, every component with its scores, the rules for form controls and the build order. Written 30 Nov 2026.

## The idea

> **Everyday UI, rebuilt as real objects.** The dark mode toggle, the code input, the file upload, the FAQ, the pricing table, the waitlist form, the cookie banner. Every site needs them. Nobody has made them feel real.

## Categories

Grouped by what the developer is building. Ten categories.

| Slug | Name | What it holds | Was |
|---|---|---|---|
| `controls` | Controls | Switches, sliders, knobs and choices | new |
| `forms` | Forms and input | Codes, passwords, uploads, dates, selects, send and copy buttons | new; takes Envelope from Messages |
| `landing` | Landing page | Waitlist, pricing, FAQ, testimonials, newsletter, cookies, features, call to action | new |
| `status` | Feedback and status | Toasts, loaders, progress, steps, empty states, errors, 404 | Status and empty states, plus Sticky Note |
| `ai` | AI apps | Prompt box, thinking, streamed answers, suggestions, model picker, push to talk | new; takes Typewriter |
| `shop` | Shop and pay | Prices, receipts, coupons, cards, carts, loyalty | same, plus Punch Card |
| `events` | Events and travel | Tickets, badges, countdowns, schedules, passes, places | Events and tickets plus Travel and places |
| `data` | Data and progress | Counters, gauges, goals and rewards | Data and counters plus Progress and rewards |
| `media` | Music and media | Players, playlists and galleries | same |
| `personal` | Personal | Portfolios and personal pages | same, plus Visitors' Book |

Why:

- **Four new categories for the four kinds of thing people build every week** (controls, forms, landing pages, AI apps). These are what kits like shadcn/ui ship first and what our set lacked.
- **Travel joins Events** (a boarding pass and a concert ticket are the same kind of object for the same kind of site: going somewhere). **Progress joins Data** (a progress jar and a goal thermometer both show a number against a goal). Two thin categories become two full ones.
- **Messages and feedback is dissolved**, because it mixed four jobs: Sticky Note is a toast (Feedback and status), Envelope is a send button (Forms), Typewriter reveals text (AI apps), Rating Knob is a control (Controls), and Visitors' Book is a guestbook (Personal).
- Punch Card (a loyalty card) moves to Shop and pay. Tally Counter (a number stepper) moves to Controls.
- `status` keeps its slug (it is still the status category, now named Feedback and status), so its URL does not change. Old category URLs redirect: `/components/progress` → `/components/data`, `/components/travel` → `/components/events`, `/components/messages` → `/components/status`.

## Rules for form controls

Every control and input in this phase:

- Is built on a real native element (`<input type="checkbox">`, `radio`, `range`, `text`, `file`, a `<button>`), visually replaced by the object but still focusable and read by screen readers; or, where no native element fits (a rotary dial), the full ARIA pattern (slider, radiogroup, listbox, tablist, accordion) plus a hidden `<input>` that carries the value into a plain `<form>`.
- Takes `name`, `value` / `defaultValue` (or `checked` / `defaultChecked`), `onChange(value)`, `disabled`, `required`, and forwards `ref` to the native element, so React Hook Form's `register()` works (its `onChange` accepts a plain value as well as an event).
- Works both ways: with `value` it follows the prop; with `defaultValue` (or nothing) it keeps its own state.
- Has the platform's keys: arrows on sliders, radios and tabs; Space and Enter on switches and buttons; Escape to close; Home and End.
- Has a visible focus ring, 44px touch targets at `--bk-scale: 1`, and drag works with touch (`touch-action` set, pointer capture).
- Under reduced motion the change still happens at once; nothing is hidden.

Helpers in `src/internal/form.ts`: `useControlled()` (value or default, follows the prop), `mergeRefs()`.

## The components

Numbers: the 11 left over from 2.0 keep their planned numbers (026–060, they were reserved, never used and never cut). New ones run on from 062.

### Controls

| No. | Name | Object | Signature moment | Need | Wow | Ours |
|---|---|---|---|---|---|---|
| 062 | Pull Chain | A ceiling lamp with a pull chain (dark mode toggle) | Pull the chain down: it stretches, snaps back, the bulb clicks off and `onChange` lets the page go dark | 5 | 5 | 5 |
| 070 | Light Switch | A wall light switch on a plate | The rocker snaps over with weight and a small lamp lights in the plate | 5 | 4 | 5 |
| 071 | Fader | A mixing-desk fader in a slot with a scale | The cap slides with weight and snaps to notches; the value shows on a small LED | 5 | 4 | 5 |
| 072 | Preset Buttons | A row of piano-key radio preset buttons | Pressing one sinks it and pops the others up | 5 | 4 | 5 |
| 073 | Gear Shift | A gear stick in a gate (segmented control) | The stick throws across the gate with a clunk to the chosen option | 4 | 5 | 5 |
| 097 | Tick Box | A paper form's tick boxes | A pen tick draws itself in the box | 5 | 3 | 3 |
| — | Rating Knob, Tally Counter | moved here | | | | |

### Forms and input

| No. | Name | Object | Signature moment | Need | Wow | Ours |
|---|---|---|---|---|---|---|
| 063 | Combination Lock | A bike lock with number rollers (one-time code) | Roll or type each digit; when the code is complete the shackle springs open | 5 | 5 | 5 |
| 064 | Rubber Stamp | A rubber stamp (copy button) | Press: the stamp comes down and leaves "COPIED" in ink | 5 | 5 | 5 |
| 074 | Mail Slot | A letterbox flap in a door (file upload) | Drop a file: the flap swings in and the letter slides through | 5 | 4 | 5 |
| 075 | Rolodex | A rotary card file (select) | Cards flip past to the chosen one | 5 | 4 | 5 |
| 083 | Padlock | A padlock beside a password field | The shackle closes and the body fills as the password gets stronger | 4 | 4 | 5 |
| 084 | Wall Calendar | A wall calendar (date picker) | The chosen day gets a marker circle drawn round it; changing month flips the page up | 5 | 4 | 4 |
| 085 | Wax Seal | A wax seal (like / favourite) | Press: the seal stamps down into a puddle of wax | 4 | 4 | 5 |
| 092 | Magnifier | A magnifying glass over a line of text (search) | The lens slides along to the end of what you type | 5 | 3 | 4 |
| 093 | Gift Tags | Paper tags on a string (tag input) | Each new tag drops onto the string and swings | 4 | 4 | 4 |
| 094 | Star Stickers | A sheet of gold star stickers (star rating) | Stars peel off the sheet and stick | 4 | 4 | 4 |
| 031 | RSVP Card | A printed invitation | Choosing an answer presses a rubber stamp onto the card | 3 | 3 | 4 |
| — | Envelope | moved here | | | | |

### Landing page

| No. | Name | Object | Signature moment | Need | Wow | Ours |
|---|---|---|---|---|---|---|
| 065 | Take a Number | A deli ticket dispenser (waitlist signup) | Submit: a numbered ticket pops out with your place in line | 5 | 5 | 5 |
| 066 | Vending Machine | A vending machine (pricing) | Choose a plan: the coil turns and the plan drops into the tray | 5 | 5 | 5 |
| 067 | Fortune Cookie | A fortune cookie (cookie consent) | Click: it cracks open and the slip unrolls with the choice | 5 | 5 | 5 |
| 068 | Launch Button | A big button under a flip-up safety cover (call to action) | Flip the cover, press the button: it sinks and lights | 5 | 5 | 5 |
| 076 | Mailbox | A mailbox with a flag (newsletter) | Subscribe: the letter goes in and the flag goes up | 5 | 4 | 5 |
| 077 | Filing Cabinet | Filing cabinet drawers (FAQ accordion) | The drawer slides out with the answer card | 5 | 4 | 5 |
| 086 | Folder Tabs | Manila folders with tabs (tabs) | The chosen folder comes to the front | 5 | 4 | 4 |
| 087 | Label Maker | Embossed label tape (feature list) | Each label embosses in, letter by letter | 4 | 4 | 5 |
| 088 | Marquee Sign | A theatre marquee with bulbs (announcement bar) | The bulbs chase round the letters | 4 | 4 | 5 |
| 095 | Cork Board | Notes pinned on a cork board (testimonials) | The pointed note lifts off its pin | 5 | 3 | 4 |
| 098 | Logbook | A typed logbook (changelog) | New entries type themselves | 4 | 3 | 4 |
| 038 | Menu Board | A felt letter board (pricing, monthly / yearly) | Switching period swaps the prices letter by letter | 4 | 4 | 4 |

### Feedback and status

| No. | Name | Object | Signature moment | Need | Wow | Ours |
|---|---|---|---|---|---|---|
| 069 | Paper Plane | A paper plane (toast) | It flies in and unfolds into the note; dismissed, it folds and flies off | 5 | 5 | 5 |
| 078 | Tape Measure | A tape measure (progress bar) | The tape pulls out to the value; at 100 it locks | 5 | 4 | 5 |
| 079 | Metro Line | A metro line map (steps) | The train runs to the current station | 5 | 4 | 5 |
| 080 | Service Bell | A desk bell (notification count) | Press: the bell dings (rings visually) and the count flips | 5 | 4 | 5 |
| 089 | Hourglass | An hourglass (loading) | The sand runs; when it runs out it turns over | 5 | 4 | 4 |
| 090 | Circuit Breaker | A tripped breaker (error with retry) | Flip it back up to retry; the lamp comes on | 4 | 4 | 5 |
| 099 | Index Cards | Blank index cards (skeleton loading) | The lines fill in when the data arrives | 4 | 3 | 4 |
| 100 | Caution Barrier | A striped barrier sign (alert banner) | The barrier lowers in; dismissed, it lifts away | 4 | 3 | 4 |
| 048 | Back Soon Sign | A "back at" clock sign (maintenance) | The hands sweep round to the return time | 3 | 3 | 4 |
| — | Sticky Note, Missing Poster, Kettle, Clipboard, Empty Box | already here or moved here | | | | |

### AI apps

| No. | Name | Object | Signature moment | Need | Wow | Ours |
|---|---|---|---|---|---|---|
| 081 | Ticker Tape | A stock ticker machine ("thinking") | The tape feeds out under the glass dome while it waits | 5 | 4 | 5 |
| 082 | Printout | Dot-matrix paper with feed holes (streamed answer) | Lines print one by one as the text streams in | 5 | 4 | 5 |
| 091 | Telegraph | A telegram form and a key (chat input) | Send taps the key; the message goes out as dots and dashes | 5 | 4 | 4 |
| 096 | Card Fan | A fanned hand of index cards (prompt suggestions) | The pointed card lifts out of the fan | 4 | 4 | 4 |
| 047 | Walkie-Talkie | A walkie-talkie (push to talk) | Hold: the key sinks, the lamp lights, the grille pulses | 3 | 4 | 5 |
| 055 | Radio Dial | A radio tuning dial (model picker) | The needle slides along the band to the next station | 3 | 4 | 5 |
| — | Typewriter | moved here | | | | |

### Shop and pay, Events and travel, Data and progress, Music and media

| No. | Name | Category | Object | Signature moment | Need | Wow | Ours |
|---|---|---|---|---|---|---|---|
| 026 | Scratch Card | Shop | A scratch-off card | Scratch the silver to reveal the prize | 2 | 4 | 4 |
| 036 | Piggy Bank | Shop | A ceramic piggy bank | A coin drops in and the pig bounces | 2 | 4 | 4 |
| 040 | Passport Stamps | Events | An open passport page | Stamps press on one by one | 2 | 4 | 5 |
| 059 | Flap Stats | Data | A split-flap board of figures | Each figure flips to its value | 3 | 4 | 3 |
| 060 | Balance Scale | Data | A balance with two pans | The beam tips toward the heavier side | 2 | 3 | 4 |
| 056 | Film Strip | Media | A strip of film | Drag to pull the strip through | 3 | 3 | 4 |
| 101 | Slide Projector | Media | A slide projector (gallery) | The slide clacks across to the next | 3 | 4 | 5 |

That is 11 + 40 = 51 new components, 95 in all.

## Status (30 Nov, evening)

All 51 are built, reviewed and committed (one commit each); scores and notes are in `V3-LOG.md`. 95 components in all.

## Build order

1. Research and scores. Done 30 Nov.
2. Categories (needed before any new `meta.ts`), with redirects.
3. The 11 left over from 2.0.
4. The new set by score: 15s (Pull Chain, Combination Lock, Rubber Stamp, Take a Number, Vending Machine, Fortune Cookie, Launch Button, Paper Plane), then 14s, 13s, 12s, 11s.
5. The website: home page hero with the most shareable ones, "Build a page" demo, docs, README.
6. Launch clips for the highest Wow scores.
7. Everything else, then update CLAUDE.md, PLAN.md and the README.
