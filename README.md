<p align="center">
  <img src="https://raw.githubusercontent.com/Raviraghul2005/bragkit/main/design/assets/glint-pearl.svg" width="140" height="140" alt="Glint, the Bragkit magpie, holding a brass pearl">
</p>

<h1 align="center">bragkit</h1>

<p align="center">
  React components that feel like real objects.<br>
  <a href="https://bragkit.vercel.app">Website</a> ·
  <a href="https://bragkit.vercel.app/components">All components</a> ·
  <a href="https://bragkit.vercel.app/theming">Theming</a> ·
  <a href="https://bragkit.vercel.app/docs">Docs</a>
</p>

Bragkit is a kit of React components that look and move like real objects: a lamp you pull for dark mode, a combination lock for one-time codes, a deli ticket machine for your waitlist, a letter board for your prices, a fortune cookie for the cookie banner, a ticket you tear, a receipt that prints. The everyday parts of a site, rebuilt as objects, with real inputs underneath. Each one is lit from above, stands on its own shadow and does one thing when you touch it. They are for any site that wants to feel alive: shops, events, apps, AI tools, blogs and portfolios. One import each, no account, no keys.

## Install

```bash
npm i bragkit
```

pnpm, yarn and bun work too. Bragkit needs React 18 or 19 and has no other dependencies.

## Use

Import the stylesheet once, anywhere (your root layout is a good place). Then add a component.

```tsx
import "bragkit/styles.css"
import { PriceTag, Receipt } from "bragkit"

<PriceTag label="Linen shirt" price={48} was={64} />
<Receipt title="Corner Shop" items={[{ label: "Flat white", qty: 2, price: 3.4 }]} tax={0.54} />
```

Every component works from props alone and renders on the server. Bragkit loads no fonts: it looks best with Archivo (with its width axis) and IBM Plex Mono, and falls back to system fonts.

To ship only one component, import it by name: `import { PriceTag } from "bragkit/price-tag"`. Its styles are at `bragkit/css/price-tag.css`, with the shared part in `bragkit/css/base.css`.

## The components

<!-- components:start -->
89 components in 10 categories. Try each one, change its props and copy the code at [bragkit.vercel.app/components](https://bragkit.vercel.app/components).

### Controls

Switches, sliders, knobs and choices: real form controls you can touch.

| Component | Import | What it is |
|---|---|---|
| [Tally Counter](https://bragkit.vercel.app/components/tally-counter) | `TallyCounter` | A number stepper: minus, the number, plus. The digits roll on wheels like a tally counter. |
| [Pull Chain](https://bragkit.vercel.app/components/pull-chain) | `PullChain` | A lamp with a pull chain: a dark mode switch you pull. |
| [Light Switch](https://bragkit.vercel.app/components/light-switch) | `LightSwitch` | A toggle switch on a wall plate, with a small lamp. |
| [Fader](https://bragkit.vercel.app/components/fader) | `Fader` | A slider as a mixing-desk fader. |
| [Preset Buttons](https://bragkit.vercel.app/components/preset-buttons) | `PresetButtons` | A choice of one, as the preset keys on an old radio. |
| [Gear Shift](https://bragkit.vercel.app/components/gear-shift) | `GearShift` | A segmented control as a gear lever in a gate. |
| [Tick Box](https://bragkit.vercel.app/components/tick-box) | `TickBox` | A checkbox as the box on a paper form, ticked with a pen. |

### Forms and input

Codes, passwords, uploads, dates, selects, and send and copy buttons.

| Component | Import | What it is |
|---|---|---|
| [RSVP Card](https://bragkit.vercel.app/components/rsvp-card) | `RsvpCard` | An invitation you answer by stamping it. |
| [Envelope](https://bragkit.vercel.app/components/envelope) | `Envelope` | A send button that seals itself like a letter. |
| [Combination Lock](https://bragkit.vercel.app/components/combination-lock) | `CombinationLock` | A one-time code input: a box per character, paste the whole code, a padlock that opens when it is right. |
| [Rubber Stamp](https://bragkit.vercel.app/components/rubber-stamp) | `RubberStamp` | A copy button that stamps "Copied" in ink. |
| [Mail Slot](https://bragkit.vercel.app/components/mail-slot) | `MailSlot` | A file upload: a drop area with its limits, then a list of files with size, progress and remove. |
| [Rolodex](https://bragkit.vercel.app/components/rolodex) | `Rolodex` | A select as a rotary card file. |
| [Padlock](https://bragkit.vercel.app/components/padlock) | `Padlock` | A password field with a padlock that closes as it gets stronger. |
| [Wall Calendar](https://bragkit.vercel.app/components/wall-calendar) | `WallCalendar` | A date picker as a wall calendar on a nail. |
| [Wax Seal](https://bragkit.vercel.app/components/wax-seal) | `WaxSeal` | A like button as a wax seal. |
| [Magnifier](https://bragkit.vercel.app/components/magnifier) | `Magnifier` | A search field with a magnifying glass on it. |
| [Gift Tags](https://bragkit.vercel.app/components/gift-tags) | `GiftTags` | A tag input as paper tags on a string. |
| [Star Stickers](https://bragkit.vercel.app/components/star-stickers) | `StarStickers` | A star rating as a sheet of gold star stickers. |

### Landing page

Waitlists, pricing, FAQs, testimonials, newsletters and cookie banners.

| Component | Import | What it is |
|---|---|---|
| [Menu Board](https://bragkit.vercel.app/components/menu-board) | `MenuBoard` | A pricing table: plan cards, a button each, and a monthly / yearly switch that shows the saving. |
| [Take a Number](https://bragkit.vercel.app/components/take-a-number) | `TakeANumber` | A waitlist signup on a deli ticket machine. |
| [Fortune Cookie](https://bragkit.vercel.app/components/fortune-cookie) | `FortuneCookie` | A cookie consent card that cracks open a fortune cookie. |
| [Launch Button](https://bragkit.vercel.app/components/launch-button) | `LaunchButton` | A big button under a flip-up safety cover. |
| [Mailbox](https://bragkit.vercel.app/components/mailbox) | `Mailbox` | A newsletter signup on a mailbox with a flag. |
| [Filing Cabinet](https://bragkit.vercel.app/components/filing-cabinet) | `FilingCabinet` | An FAQ: questions that open to show their answer, sliding out like drawers. |
| [Folder Tabs](https://bragkit.vercel.app/components/folder-tabs) | `FolderTabs` | Tabs as a stack of manila folders. |
| [Label Maker](https://bragkit.vercel.app/components/label-maker) | `LabelMaker` | A feature list on embossed label tape. |
| [Marquee Sign](https://bragkit.vercel.app/components/marquee-sign) | `MarqueeSign` | An announcement bar as a theatre marquee. |
| [Cork Board](https://bragkit.vercel.app/components/cork-board) | `CorkBoard` | Testimonials as notes pinned to a cork board. |
| [Logbook](https://bragkit.vercel.app/components/logbook) | `Logbook` | A changelog typed in a logbook. |

### Feedback and status

Toasts, loaders, progress, steps, errors, empty states and 404 pages.

| Component | Import | What it is |
|---|---|---|
| [Back Soon Sign](https://bragkit.vercel.app/components/back-soon-sign) | `BackSoonSign` | A 'will return at' sign with a clock, for maintenance pages. |
| [Missing Poster](https://bragkit.vercel.app/components/missing-poster) | `MissingPoster` | A 404 page as a poster with tear-off links. |
| [Clipboard](https://bragkit.vercel.app/components/clipboard) | `Clipboard` | A checklist on a clipboard that you tick off with a pen. |
| [Empty Box](https://bragkit.vercel.app/components/empty-box) | `EmptyBox` | An empty state: an open cardboard box. |
| [Paper Plane](https://bragkit.vercel.app/components/paper-plane) | `PaperPlane` | A toast: icon, message, an optional action and a close button; it arrives as a paper plane. |
| [Tape Measure](https://bragkit.vercel.app/components/tape-measure) | `TapeMeasure` | A progress bar as a steel tape measure. |
| [Metro Line](https://bragkit.vercel.app/components/metro-line) | `MetroLine` | Steps as a metro line map, with a train at the current station. |
| [Service Bell](https://bragkit.vercel.app/components/service-bell) | `ServiceBell` | A notification button as a hotel desk bell with a count. |
| [Hourglass](https://bragkit.vercel.app/components/hourglass) | `Hourglass` | A loading indicator as an hourglass that turns over. |
| [Circuit Breaker](https://bragkit.vercel.app/components/circuit-breaker) | `CircuitBreaker` | An error state with a retry, as a tripped breaker in a fuse box. |
| [Index Cards](https://bragkit.vercel.app/components/index-cards) | `IndexCards` | A loading skeleton as blank index cards. |
| [Caution Barrier](https://bragkit.vercel.app/components/caution-barrier) | `CautionBarrier` | An alert banner as a striped boom barrier. |

### AI apps

Prompt boxes, thinking states, streamed answers, suggestions and model pickers.

| Component | Import | What it is |
|---|---|---|
| [Typewriter](https://bragkit.vercel.app/components/typewriter) | `Typewriter` | Text that types itself out on a typewriter. |
| [Walkie-Talkie](https://bragkit.vercel.app/components/walkie-talkie) | `WalkieTalkie` | A push-to-talk key for voice input. |
| [Radio Dial](https://bragkit.vercel.app/components/radio-dial) | `RadioDial` | A radio tuning dial for choosing one of a few options. |
| [Ticker Tape](https://bragkit.vercel.app/components/ticker-tape) | `TickerTape` | A thinking indicator as a stock ticker feeding out tape. |
| [Printout](https://bragkit.vercel.app/components/printout) | `Printout` | An AI answer on dot-matrix paper. |
| [Telegraph](https://bragkit.vercel.app/components/telegraph) | `Telegraph` | The message box of an AI chat: grows as you type, Enter sends, Stop while the answer comes. |
| [Card Fan](https://bragkit.vercel.app/components/card-fan) | `CardFan` | Prompt suggestions as a fanned hand of index cards. |

### Shop and pay

Prices, receipts, coupons, cards, carts and loyalty cards.

| Component | Import | What it is |
|---|---|---|
| [Punch Card](https://bragkit.vercel.app/components/punch-card) | `PunchCard` | A paper punch card that fills up one hole at a time. |
| [Scratch Card](https://bragkit.vercel.app/components/scratch-card) | `ScratchCard` | A scratch-off card that hides a prize under silver. |
| [Price Tag](https://bragkit.vercel.app/components/price-tag) | `PriceTag` | A price tag on a string that swings when touched. |
| [Receipt](https://bragkit.vercel.app/components/receipt) | `Receipt` | A till receipt that prints itself out. |
| [Coupon](https://bragkit.vercel.app/components/coupon) | `Coupon` | A coupon you cut out to copy its code. |
| [Bank Card](https://bragkit.vercel.app/components/bank-card) | `BankCard` | A payment card that tilts toward the pointer and turns over. |
| [Piggy Bank](https://bragkit.vercel.app/components/piggy-bank) | `PiggyBank` | A piggy bank that fills toward a savings goal. |
| [Shopping Bag](https://bragkit.vercel.app/components/shopping-bag) | `ShoppingBag` | A paper shopping bag that shows what is in your cart. |

### Events and travel

Tickets, badges, countdowns, schedules, boarding passes and places.

| Component | Import | What it is |
|---|---|---|
| [Local Time](https://bragkit.vercel.app/components/local-time) | `LocalTime` | Your local time, so people know when to reach you. |
| [Admission Ticket](https://bragkit.vercel.app/components/admission-ticket) | `AdmissionTicket` | A paper ticket with a stub you can tear off. |
| [Name Badge](https://bragkit.vercel.app/components/name-badge) | `NameBadge` | A conference name badge on a lanyard. |
| [Countdown Clock](https://bragkit.vercel.app/components/countdown-clock) | `CountdownClock` | A split-flap clock counting down to a moment. |
| [Schedule Board](https://bragkit.vercel.app/components/schedule-board) | `ScheduleBoard` | An event's programme on a departures board. |
| [Boarding Pass](https://bragkit.vercel.app/components/boarding-pass) | `BoardingPass` | A boarding pass with the route drawn as an arc. |
| [Passport Stamps](https://bragkit.vercel.app/components/passport-stamps) | `PassportStamps` | An open passport page, stamped with the places visited. |
| [Map Pin](https://bragkit.vercel.app/components/map-pin) | `MapPin` | A push pin dropped on a paper map. |

### Data and progress

Counters, gauges, goals and rewards for dashboards and landing pages.

| Component | Import | What it is |
|---|---|---|
| [Stats Plaque](https://bragkit.vercel.app/components/stats-plaque) | `StatsPlaque` | Your key numbers, like stars and downloads. |
| [Head Count](https://bragkit.vercel.app/components/head-count) | `HeadCount` | A visitor counter for your site. |
| [Badge Board](https://bragkit.vercel.app/components/badge-board) | `BadgeBoard` | Enamel pins on a felt board, earned and still to earn. |
| [Achievement Medal](https://bragkit.vercel.app/components/achievement-medal) | `AchievementMedal` | A medal on a ribbon that spins when it is won. |
| [Progress Jar](https://bragkit.vercel.app/components/progress-jar) | `ProgressJar` | A glass jar filling with marbles toward a goal. |
| [Gauge](https://bragkit.vercel.app/components/gauge) | `Gauge` | An analogue dial with a needle that swings to the value. |
| [Flap Stats](https://bragkit.vercel.app/components/flap-stats) | `FlapStats` | A split-flap board of figures. |
| [Balance Scale](https://bragkit.vercel.app/components/balance-scale) | `BalanceScale` | A balance that tips toward the bigger of two numbers. |
| [Goal Thermometer](https://bragkit.vercel.app/components/goal-thermometer) | `GoalThermometer` | The fundraising thermometer, rising to the amount raised. |

### Music and media

Players, playlists and galleries.

| Component | Import | What it is |
|---|---|---|
| [Now Playing](https://bragkit.vercel.app/components/now-playing) | `NowPlaying` | The song you are listening to. |
| [Polaroid Stack](https://bragkit.vercel.app/components/polaroid-stack) | `PolaroidStack` | Your projects, as a stack of photos. |
| [Record Player](https://bragkit.vercel.app/components/record-player) | `RecordPlayer` | A turntable that starts when you press its button. |
| [Film Strip](https://bragkit.vercel.app/components/film-strip) | `FilmStrip` | A strip of film on a light box: a gallery you pull through. |
| [Slide Projector](https://bragkit.vercel.app/components/slide-projector) | `SlideProjector` | A gallery as a carousel slide projector. |

### Personal

Portfolios, personal sites and link-in-bio pages.

| Component | Import | What it is |
|---|---|---|
| [Status Card](https://bragkit.vercel.app/components/status-card) | `StatusCard` | Your current project, on a departures board. |
| [Tech Stack Keyboard](https://bragkit.vercel.app/components/tech-stack) | `TechStack` | The tools you use, as a keyboard. |
| [Open For Work](https://bragkit.vercel.app/components/open-for-work) | `OpenForWork` | Shows whether you are open for work. |
| [Currently Reading](https://bragkit.vercel.app/components/currently-reading) | `CurrentlyReading` | The book you are reading, and how far in you are. |
| [Contribution Almanac](https://bragkit.vercel.app/components/contribution-almanac) | `ContributionAlmanac` | Your GitHub contributions for the year, month by month. |
| [Calling Cards](https://bragkit.vercel.app/components/calling-cards) | `CallingCards` | Your social links, as a fan of cards. |
| [Signature](https://bragkit.vercel.app/components/signature) | `Signature` | Your signature, written out by hand. |
| [Postcard](https://bragkit.vercel.app/components/postcard) | `Postcard` | Where you are, and how to contact you. |
| [Desk Setup](https://bragkit.vercel.app/components/desk-setup) | `DeskSetup` | The gear on your desk. |
| [Visitors' Book](https://bragkit.vercel.app/components/visitors-book) | `VisitorsBook` | A guestbook visitors can sign. |

<!-- components:end -->

## Make it match your site

Three CSS variables carry across every component:

```css
:root {
  --bk-accent: #e11d48;                /* the one strong colour */
  --bk-font-sans: "Inter", sans-serif; /* every word, titles too */
  --bk-radius: 0.4em;                  /* the base corner; 0 is square */
}
```

Any accent works: from that one colour each component works out its painted parts, the readable colour for words on them (dark or light), a soft tint and a tinted shadow, so yellow, near-white and near-black look as deliberate as blue. Only the parts that would be painted on the real object take the colour; paper, brass and steel stay themselves.

Set them on `:root`, on any element, or on one component through `style`. Every other colour, font and curve is a `--bk-` variable too, and every class starts with `bk-`, so nothing collides with your own styles. Try them at [bragkit.vercel.app/theming](https://bragkit.vercel.app/theming).

Put `data-theme="dark"` on any parent for the dark theme, or pass `theme="dark"`. Paper, brass and leather keep their colour in the dark, like real objects under a lamp. Animations stop for visitors who turn motion off, and every component then shows its finished state.

## Shared props

| Prop | Type | Notes |
|---|---|---|
| `tone` | `"apricot" \| "lilac" \| "mint" \| "rose" \| "cobalt" \| "plain"` | The colour of the object. Most default to `plain`, which is neutral and uses your accent. |
| `finish` | `"subtle" \| "full"` | `subtle` (default) is the usual shape of the thing, with the object in small touches: it fits any site. `full` shows the whole object, for portfolios and heroes. Both do the whole job. |
| `theme` | `"light" \| "dark" \| "auto"` | Default: follows the page. `auto` follows the system. |
| `className`, `style`, `id` | | Passed to the outer element. |
| `labels` | object | On components with fixed words: replace any of them, to translate. |

**Size** is one CSS variable, not a prop: `--bk-scale` (1 is normal, 0.8 smaller, 1.25 bigger). Every length inside is in em, so the whole object scales: `<Gauge style={{ "--bk-scale": 0.8 }} />`.

**Layout:** a few components have a second layout, `variant="compact"`: Now Playing in one row, Admission Ticket as the stub alone, Boarding Pass as the band and the route.

## Data

Bragkit does not fetch, track or store anything by default. You pass the data, and interactive components call you back (`onChange`, `onToggle`, `onTear`, `onSend`, `onCopy`) so you can save what a visitor did.

- `ContributionAlmanac` can load a GitHub user's contributions for the last year when you give it `user`. The data comes from github-contributions-api.jogruber.de, a free public service run by a third party (no key). Or pass your own `data`.
- `LocalTime` and `CountdownClock` read the visitor's clock.
- Anything that needs a secret (live Spotify, private analytics) belongs on your server. Pass the result in as props.

## The Tech Stack Keyboard

Every tool is a key with its real logo printed on it. Give it names, or rows of names, and mark your main tools `wide`:

```tsx
<TechStack
  groups={{
    Languages: [{ name: "TypeScript", wide: true, note: "daily" }, "Rust", "Go"],
    Tools: ["Git", "Docker", "Postgres", "Figma"],
  }}
/>
```

About 175 tools have a built-in logo. Anything else gets letters, like a keyboard legend, or your own `icon` or `src`.

The logo data comes from [Simple Icons](https://simpleicons.org) (CC0). The logos are trademarks of their owners and are shown unaltered; a logo too pale for a cream key gets a dark key instead of a new colour. All the built-in logos together are about 92 KB (gzipped). In a server component (the default in the Next.js App Router) that costs the browser nothing. If it runs in the browser, use `TechKeyboard` with only the logos you need:

```tsx
import { TechKeyboard } from "bragkit"
import { react, typescript } from "bragkit/logos"

<TechKeyboard items={[{ ...typescript, wide: true }, react]} />
```

## Building blocks

The parts the components are made of are exported too: `Case`, `Placard`, `Plinth`, `Hang`, `BrassPlate`, `Medal` and `LiveDot`.

## Suggest a component

[Open an issue](https://github.com/Raviraghul2005/bragkit/issues/new?template=suggest-an-exhibit.yml) and name the real-world object and the one thing it does when touched.

## Development

```bash
npm install
```

```bash
npm run dev
```

The repo is an npm workspace: `packages/bragkit` is the package and `apps/web` is the website. `npm run build` builds both, `npm run typecheck` checks both, and `npm test -w bragkit` runs the tests. `EXPANSION.md` is the brief for Bragkit 2.0 and `EXPANSION-LOG.md` the running record; `CLAUDE.md` holds the design rules.

To add a component, create `packages/bragkit/src/exhibits/<slug>/` with the component, its CSS, a `meta.ts` and a test, then add it to `src/index.ts`, `src/registry.ts` and `src/styles.css`. The website builds its pages from the registry.

## License

In plain words:

- **The code is MIT.** Use Bragkit in any project, free or paid, and change it as you like. Keep the copyright notice. See [`LICENSE`](LICENSE). Copyright (c) 2026 Ravi Raghul.
- **The brand and the mascot are not.** The name Bragkit, the bragkit wordmark and Glint the magpie belong to the owner. If you publish your own fork, give it a different name and logo. See [`TRADEMARKS.md`](TRADEMARKS.md).
- **Glint's artwork** (`glint-*.svg`) is licensed CC BY-NC-ND 4.0: you may share it unchanged, with credit, for non-commercial uses. See [`design/assets/LICENSE`](design/assets/LICENSE).
