# Bragkit plan

`V3.md` is the brief for Bragkit 3.0, `V3-PLAN.md` the plan and `V3-LOG.md` the running record (research, scores, decisions). The 2.0 brief and record are `EXPANSION.md` and `EXPANSION-LOG.md`. Start a session with: "Read V3.md and V3-LOG.md, then continue where you stopped."

## Where things stand (30 Nov 2026)

Done:

- **The direction.** "Components that feel real", and since 3.0: everyday UI rebuilt as real objects. The dark mode switch is a lamp, the code input a combination lock, the waitlist a deli ticket machine, the pricing table a vending machine, the cookie banner a fortune cookie.
- **95 components in 10 categories**, grouped by what you build. The 11 left from the 2.0 plan and 40 new ones were built in 3.0 (51 in all), each reviewed on `/sheet/<slug>` and scored in `V3-LOG.md`.
- **Real form controls.** Controls and inputs are real inputs or full ARIA patterns, with name, value / defaultValue, onChange, disabled, required and a forwarded ref.
- **The site.** The hero hangs the lamp (pull it and the whole site goes dark), the ticket machine, the copy stamp and the code lock; ten category cases; `/build`, a sample landing page made only of Bragkit components; docs on controls and forms; the README list generated from the registry. Old category URLs redirect.
- **Launch clips** in `launch-media/` (WebM, 1080x1080 and 1280x720, light and dark) with the best 10 for X in its README.
- **Not published** to npm (the owner does that).

## Next, in order

1. **First npm publish**, by the owner: `npm publish` from `packages/bragkit` (the `prepublishOnly` script runs the checks). Until then the install line on the site does not work for strangers.
2. **Turn the best clips into MP4** for X (`launch-media/README.md` has the command) and post them.
3. **A real-device pass**: the new controls on iOS Safari, Android Chrome and Firefox, and with a screen reader (only Chromium-based browsers have been used).
4. **Sizes** for the 51 new components: `npm run sizes -w bragkit`, into `V3-LOG.md`.
5. **Ideas held back** (see `V3-LOG.md`): a washing-machine loader, a vertical fader, a range (two-thumb) fader, a time picker on the Wall Calendar, a Rolodex with search.

## Categories

| Slug | Name | Components |
|---|---|---|
| `controls` | Controls | Rating Knob, Tally Counter, Pull Chain, Light Switch, Fader, Preset Buttons, Gear Shift, Tick Box |
| `forms` | Forms and input | RSVP Card, Envelope, Combination Lock, Rubber Stamp, Mail Slot, Rolodex, Padlock, Wall Calendar, Wax Seal, Magnifier, Gift Tags, Star Stickers |
| `landing` | Landing page | Menu Board, Take a Number, Vending Machine, Fortune Cookie, Launch Button, Mailbox, Filing Cabinet, Folder Tabs, Label Maker, Marquee Sign, Cork Board, Logbook |
| `status` | Feedback and status | Sticky Note, Back Soon Sign, Missing Poster, Kettle, Clipboard, Empty Box, Paper Plane, Tape Measure, Metro Line, Service Bell, Hourglass, Circuit Breaker, Index Cards, Caution Barrier |
| `ai` | AI apps | Typewriter, Walkie-Talkie, Radio Dial, Ticker Tape, Printout, Telegraph, Card Fan |
| `shop` | Shop and pay | Punch Card, Scratch Card, Price Tag, Receipt, Coupon, Bank Card, Piggy Bank, Shopping Bag |
| `events` | Events and travel | Local Time, Admission Ticket, Name Badge, Countdown Clock, Schedule Board, Boarding Pass, Passport Stamps, Luggage Tag, Map Pin |
| `data` | Data and progress | Stats Plaque, Head Count, Badge Board, Achievement Medal, Progress Jar, Gauge, Flap Stats, Balance Scale, Goal Thermometer |
| `media` | Music and media | Now Playing, Polaroid Stack, Cassette, Record Player, Film Strip, Slide Projector |
| `personal` | Personal | Status Card, Tech Stack Keyboard, Open For Work, Currently Reading, Contribution Almanac, Calling Cards, Signature, Postcard, Desk Setup, Visitors' Book |

Retired numbers, never reused: 002, 008, 010, 011, 013, 021.
Old category URLs redirect: `/components/progress` to `data`, `/components/travel` to `events`, `/components/messages` to `status`.

## Promises the site makes

Each one must stay true, or the line gets removed.

- React 18 and 19 supported (peer dependencies; tested on 19). Form controls use `forwardRef`, which both support.
- Works in Next.js, Vite and Astro.
- Typed props with autocomplete.
- You only ship the components you import (one entry per component; split output).
- Restyle everything with CSS variables (`--bk-*`); three of them carry your brand.
- Dark theme included, and a switch on the site (and a lamp).
- Keyboard friendly, calm with reduced motion. Controls are real inputs and work in plain forms.
- MIT licence for the code, no account needed.
- Installs with npm, pnpm, yarn and bun. **Not true until the first publish.**

## Demo data

Everything shown on the site is each component's `example` in its `meta.ts`, or the sample page on `/build`: invented, plausible, and not presented as the maintainer's. Sample quotes are about an invented bakery, never about Bragkit. The only real numbers on the site are the visitor count and the clocks.

## Open items

- Check that the domain and the X handle for "bragkit" are still free, and decide on the name (see the note in `EXPANSION-LOG.md`).
- The Signature uses a script face from the visitor's device, so it looks a little different on Windows, macOS and Android.
- Glint has no head-only logo yet; the full bird is used as the icon.
