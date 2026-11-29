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

Bragkit is a kit of React components that look and move like real objects: a ticket you tear, a receipt that prints, a price tag on a string, a gauge, a door sign, a record player. Each one is lit from above, stands on its own shadow and does one thing when you touch it. They are for any site that wants to feel alive: shops, events, apps, AI tools, blogs and portfolios. One import each, no account, no keys.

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

41 components in nine categories. Try each one, change its props and copy the code at [bragkit.vercel.app/components](https://bragkit.vercel.app/components).

### Shop and pay

| Component | Import | What it is |
|---|---|---|
| [Price Tag](https://bragkit.vercel.app/components/price-tag) | `PriceTag` | A price tag on a string that swings when touched. |
| [Receipt](https://bragkit.vercel.app/components/receipt) | `Receipt` | A till receipt that prints itself out. |
| [Coupon](https://bragkit.vercel.app/components/coupon) | `Coupon` | A coupon you cut out to copy its code. |
| [Bank Card](https://bragkit.vercel.app/components/bank-card) | `BankCard` | A payment card that tilts toward the pointer and turns over. |

### Events and tickets

| Component | Import | What it is |
|---|---|---|
| [Admission Ticket](https://bragkit.vercel.app/components/admission-ticket) | `AdmissionTicket` | A paper ticket with a stub you can tear off. |
| [Name Badge](https://bragkit.vercel.app/components/name-badge) | `NameBadge` | A conference name badge on a lanyard. |
| [Countdown Clock](https://bragkit.vercel.app/components/countdown-clock) | `CountdownClock` | A split-flap clock counting down to a moment. |
| [Schedule Board](https://bragkit.vercel.app/components/schedule-board) | `ScheduleBoard` | An event's programme on a departures board. |

### Messages and feedback

| Component | Import | What it is |
|---|---|---|
| [Visitors' Book](https://bragkit.vercel.app/components/visitors-book) | `VisitorsBook` | A guestbook visitors can sign. |
| [Sticky Note](https://bragkit.vercel.app/components/sticky-note) | `StickyNote` | A toast that sticks onto the page like a note. |
| [Envelope](https://bragkit.vercel.app/components/envelope) | `Envelope` | A send button that seals itself like a letter. |
| [Typewriter](https://bragkit.vercel.app/components/typewriter) | `Typewriter` | Text that types itself out on a typewriter. |

### Status and empty states

| Component | Import | What it is |
|---|---|---|
| [Missing Poster](https://bragkit.vercel.app/components/missing-poster) | `MissingPoster` | A 404 page as a poster with tear-off links. |
| [Kettle](https://bragkit.vercel.app/components/kettle) | `Kettle` | A loading state: a kettle on the stove. |
| [Clipboard](https://bragkit.vercel.app/components/clipboard) | `Clipboard` | A checklist on a clipboard that you tick off with a pen. |
| [Empty Box](https://bragkit.vercel.app/components/empty-box) | `EmptyBox` | An empty state: an open cardboard box. |

### Progress and rewards

| Component | Import | What it is |
|---|---|---|
| [Punch Card](https://bragkit.vercel.app/components/punch-card) | `PunchCard` | A paper punch card that fills up one hole at a time. |
| [Badge Board](https://bragkit.vercel.app/components/badge-board) | `BadgeBoard` | Enamel pins on a felt board, earned and still to earn. |
| [Achievement Medal](https://bragkit.vercel.app/components/achievement-medal) | `AchievementMedal` | A medal on a ribbon that spins when it is won. |
| [Progress Jar](https://bragkit.vercel.app/components/progress-jar) | `ProgressJar` | A glass jar filling with marbles toward a goal. |

### Travel and places

| Component | Import | What it is |
|---|---|---|
| [Local Time](https://bragkit.vercel.app/components/local-time) | `LocalTime` | Your local time, so people know when to reach you. |
| [Boarding Pass](https://bragkit.vercel.app/components/boarding-pass) | `BoardingPass` | A boarding pass with the route drawn as an arc. |
| [Luggage Tag](https://bragkit.vercel.app/components/luggage-tag) | `LuggageTag` | A leather luggage tag that turns over to show its card. |
| [Map Pin](https://bragkit.vercel.app/components/map-pin) | `MapPin` | A push pin dropped on a paper map. |

### Music and media

| Component | Import | What it is |
|---|---|---|
| [Now Playing](https://bragkit.vercel.app/components/now-playing) | `NowPlaying` | The song you are listening to. |
| [Polaroid Stack](https://bragkit.vercel.app/components/polaroid-stack) | `PolaroidStack` | Your projects, as a stack of photos. |
| [Cassette](https://bragkit.vercel.app/components/cassette) | `Cassette` | A cassette tape that plays when pressed. |
| [Record Player](https://bragkit.vercel.app/components/record-player) | `RecordPlayer` | A turntable that starts when you press its button. |

### Data and counters

| Component | Import | What it is |
|---|---|---|
| [Stats Plaque](https://bragkit.vercel.app/components/stats-plaque) | `StatsPlaque` | Your key numbers, like stars and downloads. |
| [Head Count](https://bragkit.vercel.app/components/head-count) | `HeadCount` | A visitor counter for your site. |
| [Gauge](https://bragkit.vercel.app/components/gauge) | `Gauge` | An analogue dial with a needle that swings to the value. |
| [Tally Counter](https://bragkit.vercel.app/components/tally-counter) | `TallyCounter` | A hand-held clicker that counts one press at a time. |

### Personal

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

## Make it match your site

Three CSS variables carry across every component:

```css
:root {
  --bk-accent: #e11d48;                /* the one strong colour */
  --bk-font-sans: "Inter", sans-serif; /* every word, titles too */
  --bk-radius: 0.4em;                  /* the base corner; 0 is square */
}
```

Set them on `:root`, on any element, or on one component through `style`. Every other colour, font and curve is a `--bk-` variable too, and every class starts with `bk-`, so nothing collides with your own styles. Try them at [bragkit.vercel.app/theming](https://bragkit.vercel.app/theming).

Put `data-theme="dark"` on any parent for the dark theme, or pass `theme="dark"`. Paper, brass and leather keep their colour in the dark, like real objects under a lamp. Animations stop for visitors who turn motion off, and every component then shows its finished state.

## Shared props

| Prop | Type | Notes |
|---|---|---|
| `tone` | `"apricot" \| "lilac" \| "mint" \| "rose" \| "cobalt" \| "plain"` | The colour of the object. Most default to `plain`, which is neutral and uses your accent. |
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
