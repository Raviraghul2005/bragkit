# Bragkit plan

`EXPANSION.md` is the brief for Bragkit 2.0, `EXPANSION-PLAN.md` the plan and `EXPANSION-LOG.md` the running record (decisions, scores, sizes, what was cut). Start a session with: "Read EXPANSION.md and EXPANSION-LOG.md, then continue where you stopped."

## Where things stand (29 Nov 2026)

Done:

- **The direction.** "Components that feel real." Nine categories; the first fifteen portfolio components are now one category (Personal) and six of them moved to where a stranger would look for them.
- **The foundation.** Categories and use cases in the registry; `--bk-accent`, `--bk-font-sans` and `--bk-radius` carry across every component; every fixed word is a prop (`labels`); new components default to a neutral `plain` tone; size is one CSS variable (`--bk-scale`), and `variant="compact"` exists where the layout changes (Now Playing, Admission Ticket, Boarding Pass).
- **44 components** (15 from the first collection, 29 new). Every category has at least four.
- **The site.** New landing message and hero, a categories section with live examples, `/components` grouped and searchable, a page per category, component pages with "Use it for", related components, On a page / Replay (the preview follows the site's light/dark switch); `/theming` ("Make it match your site"); docs by category; a site-wide dark switch. `/exhibits` redirects.
- **Fixes.** Counters always show the real number; the real album cover was removed, then restored on the site demo at the owner's request (the package never ships it); old CSS removed.
- **Licensing.** Code MIT (Copyright (c) 2026 Ravi Raghul); the name, wordmark and Glint are the owner's (`TRADEMARKS.md`); Glint's artwork is CC BY-NC-ND 4.0.
- **Ready to publish.** `bragkit` 0.3.0; the name is free on npm (checked 28 Nov); `npm pack` works. Not published.

## Next, in order

1. **First npm publish**, by the owner: `npm publish` from `packages/bragkit` (the `prepublishOnly` script runs the checks). Until then the install line on the site does not work for strangers.
2. **The rest of `EXPANSION-PLAN.md`**: Scratch Card, RSVP Card, Piggy Bank, Menu Board, Passport Stamps, Walkie-Talkie, Back Soon Sign, Radio Dial, Film Strip, Flap Stats, Balance Scale.
3. **Sizes** for the three newest components (Shopping Bag, Rating Knob, Goal Thermometer): run `npm run sizes -w bragkit` and fill the columns in `EXPANSION-LOG.md`.
4. **A screen reader pass** and a check in Safari and Firefox (only Chromium has been used).
5. **Server adapters** for live data that needs a secret (Spotify for Now Playing, analytics for Head Count). Examples, not package code.

## Categories

| Slug | Name | Components |
|---|---|---|
| `shop` | Shop and pay | Price Tag, Receipt, Coupon, Bank Card, Shopping Bag |
| `events` | Events and tickets | Admission Ticket, Name Badge, Countdown Clock, Schedule Board |
| `messages` | Messages and feedback | Visitors' Book, Sticky Note, Envelope, Typewriter, Rating Knob |
| `status` | Status and empty states | Missing Poster, Kettle, Clipboard, Empty Box |
| `progress` | Progress and rewards | Punch Card, Badge Board, Achievement Medal, Progress Jar |
| `travel` | Travel and places | Local Time, Boarding Pass, Luggage Tag, Map Pin |
| `media` | Music and media | Now Playing, Polaroid Stack, Cassette, Record Player |
| `data` | Data and counters | Stats Plaque, Head Count, Gauge, Tally Counter, Goal Thermometer |
| `personal` | Personal | Status Card, Tech Stack Keyboard, Open For Work, Currently Reading, Contribution Almanac, Calling Cards, Signature, Postcard, Desk Setup |

Retired numbers, never reused: 002, 008, 010, 011, 013, 021.

## Promises the site makes

Each one must stay true, or the line gets removed.

- React 18 and 19 supported (peer dependencies; tested on 19).
- Works in Next.js, Vite and Astro.
- Typed props with autocomplete.
- You only ship the components you import (one entry per component; split output).
- Restyle everything with CSS variables (`--bk-*`); three of them carry your brand.
- Dark theme included, and a switch on the site.
- Keyboard friendly, calm with reduced motion.
- MIT licence for the code, no account needed.
- Installs with npm, pnpm, yarn and bun. **Not true until the first publish.**

## Demo data

Everything shown on the site is each component's `example` in its `meta.ts`: invented, plausible, and not presented as the maintainer's. The only real numbers on the site are the visitor count and the clocks. The Star button shows no count for now (owner's call).

## Open items

- Check that the domain and the X handle for "bragkit" are still free, and decide on the name (see the note in `EXPANSION-LOG.md`).
- The Signature uses a script face from the visitor's device, so it looks a little different on Windows, macOS and Android. A bundled path font would fix that.
- Glint has no head-only logo yet; the full bird is used as the icon.
