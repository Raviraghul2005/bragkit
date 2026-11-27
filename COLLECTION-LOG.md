# Collection log

The running record of the Collection Build (see `COLLECTION.md`). If a session stops halfway, start here.

## State report (audit, 15 Nov 2026)

**The package (`packages/bragkit`)**: five real components (NowPlaying, Streak, LocalTime, StatusCard, TechStack), each with tested logic. They work, but:

- They are flat cards (label, number, bar). None reads as a real object and none has a signature moment.
- Styles are injected as `<style>` tags from JS strings, and they read unprefixed tokens (`--ink`, `--wall`). A library must not collide with the user's names.
- No `size` prop, no `theme` prop, no primitives, no registry, no subpath exports, one bundle with a blanket `"use client"`.
- Tests cover logic only; nothing renders a component.

**The website (`apps/web`)**: the landing page widgets are real imported components, not fake markup. Problems found in the browser (1440, 1024, 390, light and dark):

1. Now Playing shows a real album cover with a photo of a real person (`public/assets/now-playing-cover.png`). The brief forbids this. Removed: the file is deleted and the sleeve is now drawn in CSS.
2. The hero Streak reads the maintainer's real GitHub and shows "1 day" with six empty tiles. Honest, but weak, and the demo should not be the maintainer's data. Demos now use each exhibit's invented example data.
3. The collection copy says "Five widgets at opening. Each one reads live data". Only the streak and the clock were live. Rewritten.
4. `/exhibits` is one long column of form cards. It is a settings page, not a gallery. Rebuilt as a gallery wall with a page per exhibit.
5. At 390px the hero widgets are squeezed into two tiny columns. Fixed: one column, each exhibit at its own width.
6. Dark theme: tokens exist and the page holds up, but there is no way to switch. The exhibit pages now have a light/dark preview toggle; a site-wide switch is left for later.
7. The hero, the brass plate, the golden ticket and the footer are good. Kept.

**Build**: `npm run build` passes, 29 logic tests pass.

## Decisions

- **One stylesheet.** `import "bragkit/styles.css"` once. No CSS-in-JS. Per-exhibit files also ship at `bragkit/css/<slug>.css` (with `bragkit/css/base.css`) for people who want the minimum.
- **Tokens** are `--bk-*`, set on `:root`. Dark values apply under any `[data-theme="dark"]` ancestor, or with `theme="dark"`; `theme="auto"` follows the system. No `theme` prop means "follow the page".
- **Materials keep their colour in the dark.** Paper, brass, felt, enamel and the candy tones stay as they are (a lit object in a dark room). Only `plain` surfaces and text that sits on the wall follow the theme.
- **Sizes** are one variable: `--bk-scale` (sm 0.8, md 1, lg 1.25). Every length inside an exhibit is in `em`, so anything scales, and people can set their own scale.
- **Tone** sets four variables (`--bk-t-top`, `--bk-t`, `--bk-t-shade`, `--bk-t-deep`). `--bk-accent` overrides the strong colour of any exhibit.
- **`"use client"`** is written only in the files that need it. The build adds it to the matching output files, so static exhibits stay server components.
- **Tests** render every exhibit to HTML with `react-dom/server` (no props, then example props) and check that an animated exhibit's stylesheet handles reduced motion. No DOM library was added.
- **Dev dependency added: `esbuild`** (already installed through tsup; now named directly). It bundles and minifies the CSS. No runtime dependencies.
- **Screenshots** are taken with headless Edge through the DevTools protocol (a small script outside the repo), so Playwright was not added.
- `Streak` is now `ShippingStreak` (`Streak` stays as an alias). `hour12` on LocalTime became `format="12h" | "24h"`.

- **Tech Stack Shelf shows real logos (owner's request, 15 Nov).** The lettered blocks were rejected. It is now small framed logos on a picture ledge. The logo data comes from Simple Icons (CC0-1.0), copied into `src/exhibits/tech-stack/logos.ts` by `scripts/gen-logos.mjs`; `simple-icons` is a dev dependency only, so there is still no runtime dependency. Logos are drawn unaltered in the brand's own colour, inside the exhibit that is about those tools. Cost: the 53 built-in logos are about 25 KB gzipped, well over the 4 KB target. They never reach the browser when TechStack is used as a server component (Next.js App Router). For the small path there is `TechShelf` plus single logos from `bragkit/logos`.
- **Tech Stack, third version: a keyboard (owner's request, 18 Nov).** The framed logos on a ledge did not work once someone has many tools. Now every tool is a keycap with its logo printed on it, in rows by group, with wide keys for main tools. Pressing a key sends it down and types its name onto a small screen in the case. The screen is pure CSS (each key carries its own screen text, laid over the real screen), so it stays a server component. 178 built-in logos. Logos too pale for a cream key (JavaScript, React, Linux) get a dark key instead of being recoloured. Cost: all logos together are 91.5 KB gzipped if the exhibit runs in the browser; nothing in a server component. `TechKeyboard` plus single logos from `bragkit/logos` is the small path. `TechShelf` is gone. Ideas held back: a shadow board (tools hung on a pegboard with painted outlines) and a specimen drawer (logos pinned like a museum collection).
- **Contribution graph, second version: an almanac (owner's request, 18 Nov).** The Tapestry showed too little: no months, no total over a year, no streaks. Looked first at what exists (GitHub's own graph, react-activity-calendar and react-github-calendar, Kibo UI, cal-heatmap): almost all are one 53-week strip with month labels, a total and a Less/More legend. They scroll sideways on phones, the months run together, and they say one number. The almanac is a paper card pinned to the wall with twelve small calendar pages, one per month, each with its name and total. Months always split into even rows (6+6, 4+4+4, 3+3+3+3, or one strip of 12 with `perRow={12}`), so it never scrolls sideways. Underneath: a readout line that names the day or month you point at (and, at rest, your busiest weekday and active days), the Less/More legend, and four figures: longest streak, current streak, busiest day, best month. Shades follow GitHub's rule (quartiles of the busy days). Days are stamped in month by month when the card comes into view. `user` loads real data from github-contributions-api.jogruber.de, the free keyless service the popular libraries use; checked against a real public profile. Slug and name changed: `contribution-tapestry` is gone, it is `contribution-almanac` / `ContributionAlmanac` now.
- **The landing page reads the registry.** The hero frames and the highlights use each exhibit's example data, so adding or rebuilding an exhibit needs no site edits.
- **Client chunks.** The build output is split into shared chunks, so `scripts/finish-build.mjs` marks every chunk that defines a client component or uses browser-only hooks with `"use client"`. Static exhibits (Now Playing, Tech Stack) stay server components.

## Exhibits

Scores are for the eight questions in the quality bar, in order (screenshot-worthy, real object, signature moment, dark, small sizes, calm type, clear props, family). All were checked at sm, md and lg, light and dark, and in a 320px column. Sizes are the exhibit imported alone, minified and gzipped, without React.

| No. | Exhibit | Status | Scores (1–8) | JS gzip | CSS gzip | Notes |
|---|---|---|---|---|---|---|
| 001 | Now Playing | done | 4.5 5 4.5 4 4.5 5 5 5 | 0.7 KB | 1.2 KB | Server component. Sleeve art is drawn from the tone by default. Optional `cover` URL prints an image on the sleeve; the website demo uses the real "My World 2.0" cover at the owner's request (Nov 2026), kept out of the package. |
| 002 | Shipping Streak | cut (23 Nov) | 4 4 4 4.5 4.5 5 4 5 | – | – | Removed from the package and the site at the owner's request. See Skipped or cut. |
| 003 | Local Time | done (livelier, 26 Nov) | 5 5 4.5 5 4.5 4.5 4.5 5 | 2.3 KB | 2.1 KB | Sky follows the clock, not real sunrise times. `at` fixes the moment for demos and tests. Made livelier at the owner's request: clouds tinted by the sky drift past, stars twinkle, the sun glows, the colon blinks (not on a fixed `at` clock), the sun or moon rises into place when the window comes into view, and only the digits that change roll up. Touched (or tapped), two birds fly by day and a star falls at night. All of it stops with reduced motion. Motion is transform and opacity only, apart from the sun's glow. |
| 004 | Status Card | done | 5 5 4.5 5 4.5 4 5 4.5 | 1.5 KB | 0.7 KB | Departures board. Flips when it scrolls into view and when the title changes. |
| 005 | Tech Stack Keyboard | done (third version) | 5 5 4.5 5 4.5 5 4.5 5 | 91.5 KB with all logos | 1.7 KB | Rebuilt as a keyboard on 18 Nov, see Decisions. Server component. When fewer keys fit than `columns`, the keys grow a little to fill the row, so a narrow keyboard has no empty strip on the right. |
| 006 | Open For Work | done | 5 5 5 4.5 4.5 5 5 5 | 0.8 KB | 1.2 KB | Door sign. Turning it is local to the visitor. The word is 2.6em (was 3.5em) so "Closed" fits the sign in the wide Archivo cut. |
| 007 | Currently Reading | done (upgraded 23 Nov) | 5 5 4.5 4.5 4.5 5 5 4.5 | 1.0 KB | 1.9 KB | Built in the second pass (16 Nov). A real 3D box: the cover is the side of the spine. Upgraded on 23 Nov at the owner's request: optional `cover` image, cloth-bound neighbours (bands, labels, one leaning, two lying flat), optional `shelf` of titled books, tap to pull out on touch screens. The hover is unchanged. Neighbours carry no invented titles. Server component. |
| 008 | Coding Today | cut (27 Nov) | 4.5 5 4.5 4.5 4 5 5 4.5 | – | – | Removed at the owner's request. See Skipped or cut. |
| 009 | Contribution Almanac | done (replaced the Tapestry) | 5 4.5 4.5 5 5 5 4.5 5 | 3.7 KB | 1.7 KB | Rebuilt on 18 Nov, see Decisions. Client component (hover readout, optional live data). |
| 010 | Trophy Case | cut (27 Nov) | 5 5 4.5 5 4.5 5 4.5 5 | – | – | Removed at the owner's request. See Skipped or cut. |
| 011 | Ship Log | cut (27 Nov) | 4 4 4 4.5 4.5 5 5 5 | – | – | Removed at the owner's request. See Skipped or cut. |
| 012 | Stats Plaque | done | 4.5 5 4.5 5 4.5 4.5 5 5 | 1.2 KB | 0.9 KB | Counts text like 1.2k and 99.9% too. |
| 013 | Pinned Repo | cut (27 Nov) | 4.5 5 4 4.5 4.5 5 5 5 | – | – | Removed at the owner's request. See Skipped or cut. |
| 014 | Polaroid Stack | done | 4.5 4.5 4 4.5 4 4.5 5 4.5 | 0.9 KB | 1.2 KB | Built in the second pass. Four abstract prints drawn in CSS stand in for photos, so the demo uses no real pictures. |
| 015 | Calling Cards | done (one redesign round) | 4 4.5 4.5 4.5 4 5 5 4.5 | 0.5 KB | 0.8 KB | At rest the top card now sits straight. Words, not logos. Server component. |
| 016 | Signature | done | 4 4.5 4.5 4.5 4 4.5 5 4.5 | 1.0 KB | 0.8 KB | Name mode uses a script face from the visitor's device, so it varies by system. `path` mode is exact. |
| 017 | Postcard | done | 4.5 4.5 4.5 4.5 4 5 5 4.5 | 0.8 KB | 1.3 KB | Picture and stamp drawn in CSS. The hidden side is out of the tab order. The message is set in the sans at 0.8125em (the wide display cut overflowed the card) and stops at five lines, clear of the turn button. |
| 018 | Desk Setup | done | 4 4 4.5 4 4 5 5 4.5 | 1.4 KB | 0.8 KB | Built in the second pass. Ten line drawings. The plainest of the set: line art, not a lit object. Server component. |
| 019 | Visitors' Book | done (one redesign round) | 4.5 4.5 4.5 4.5 4 4.5 4.5 4.5 | 1.6 KB | 1.8 KB | Stores nothing; `onSign` hands over each entry. On the site signing is a demo and nothing is saved. The page turn now lifts the written page itself, with the next page on its back, instead of a blank sheet over pages that had already changed. |
| 020 | Head Count | done | 4.5 5 4.5 4.5 4.5 5 5 5 | 1.0 KB | 0.8 KB | Counts nothing itself; you pass the number. |
| 021 | Days Since | cut (27 Nov) | 4.5 4.5 4.5 4.5 4.5 5 5 5 | – | – | Removed at the owner's request. See Skipped or cut. |

All CSS together (`bragkit/styles.css`) is 14.2 KB gzipped; the shared base is 3.5 KB.

The scores are my own reading of the screenshots. Question 3 (smooth at 60 fps) was judged from stills taken mid-motion, not from a frame-rate measurement.

## The site

- `/exhibits` is a salon hang built from the registry: columns of different heights, a placard under each exhibit, a filter by wing, Glint at the end of the filter row, and a "Suggest an exhibit" card that opens the issue template.
- `/exhibits/[slug]` is a room per exhibit: live preview with light/dark and S/M/L, a props panel built from `meta.props`, the code with a copy button, the install plate, how it works, the props table, and previous/next rooms.
- `/sheet/[slug]` shows one exhibit at every size in light and dark and in a 320px column. It is for review and is not linked.
- The landing page shows six highlights and links to the full collection with the real count. The hero frames, the highlights, the "curate your own wing" preview and the visitors' book all use real exhibits now.
- `/docs` is built from the registry too.

## Checks done

- Build and type checks pass. 215 tests pass (every exhibit rendered with no props and with its example props, plus the logic).
- Every exhibit fits a 288px-wide column (a 320px screen with 16px gutters). The landing page, the gallery and the rooms do not scroll sideways at 320px.
- With reduced motion switched on, the gallery was checked by eye: every exhibit shows its finished state (board text, plaque numbers, counter, timeline, signature).
- Not done: a screen reader pass, and real-device testing on Safari and Firefox. Screenshots were taken in Edge (Chromium) only.

## Skipped or cut

- **New fonts (27 Nov, owner's choice): Archivo and IBM Plex Mono.** Geist, Geist Mono and Instrument Serif are gone. The owner did not want italic or anything that reads as handwriting, so titles and the headline accent word are Archivo's expanded cut (font-stretch 125%, weight 500), upright, instead of an italic serif. Picked from a side-by-side preview of four free pairings (Instrument Sans with an upright serif, Syne, Funnel, Archivo); paid fonts were ruled out because their licences do not allow the files in a public repo. The package token `--bk-font-serif` became `--bk-font-display`, with `--bk-display-stretch` and `--bk-display-weight` (no one depends on the old name: the package is not on npm yet). Calling Cards handles and Currently Reading spine titles use normal width and the handles are smaller, because the wide cut did not fit. Handwriting (`--bk-font-script`) is unchanged.
- **Site copy rewritten in plain words (27 Nov, owner's request).** The museum role-play read as cringe and got in the way: "Visitor information", opening hours, admission, gift shop, rooms, wings, curators, patrons, a ticket "No. 000001". Now: components, all components, categories (Right now, Your work, About you, Visitors), FAQ with real questions and straight answers, guestbook, sponsors, "Get started". Each component's one-line summary was rewritten the same way. The look is unchanged; the Voice section of CLAUDE.md now says to keep the words plain.
- **Five more cut on 27 Nov at the owner's request: No. 008 Coding Today, 010 Trophy Case, 011 Ship Log, 013 Pinned Repo and 021 Days Since.** The owner found them not useful on a portfolio. Their components (`CodingToday`, `TrophyCase`, `ShipLog`, `PinnedRepo`, `DaysSince`) are no longer exported, the shared language list (`internal/languages.ts`) went with Coding Today and Pinned Repo, and the five numbers are retired. On the site, the Postcard took Days Since's place in the hero, Currently Reading took Trophy Case's place among the six highlights, and the footer links to Currently Reading. 15 exhibits remain.
- **No. 002 Shipping Streak, cut on 23 Nov at the owner's request.** The tile wall carried no information beyond its number (every tile the same colour, a black "today" tile that read as an error), was not a real object, and overlapped the Contribution Almanac (days and streaks) and Days Since (a big running number). A paper-chain redesign was tried the same day and also rejected. `ShippingStreak` and its old alias `Streak` are no longer exported; the number 002 is retired, not reused. On the site, Days Since took its place in the hero, and the developers code sample shows `ContributionAlmanac` instead. If a streak comes back, it should be a new exhibit with its own number.
- 007, 014 and 018 were left out of the first pass and built in a second one on 16 Nov, at the owner's request.
- **`since` on the Status Card** (week counter) was dropped; `note` covers it.
- **The `variant="bare"` prop** of the old widgets is gone. Exhibits are objects, not cards with an optional frame.
- **A site-wide dark switch.** The exhibits and their rooms have dark.
- **Commits:** each exhibit has its own commit. The Ship Log commit went in with one wrong test expectation, fixed in the commit after it.

## Things the owner should know

- **The package is not published.** `npm i bragkit` on the site will not work for strangers until the first publish.
- **Nothing was pushed.** All work is in local commits on `main`.
- **The demo song is "Baby" by Justin Bieber as text only**, as the brief asked.
- A dev server from another session was running on port 3000 during this work, so `scripts/dev-alt.mjs` (port 3100, its own build folder) was added to run a second one.

## Reserve collection (ideas for later)

- Discord presence through the public Lanyard API (keyless).
- Live Spotify for Now Playing: needs a secret, so it is a server adapter, not a browser feature.
- Weather window (a sibling of Local Time), "on repeat" record crate, career timeline, coffee counter, uses page.
- A bundled single-stroke script font for the Signature, so it looks the same everywhere.
- A cheaper way to ship the Tech Stack's built-in logos when it runs in the browser (load only the ones used).
- Tech Stack alternatives: a shadow board, a specimen drawer.
- A site-wide dark switch.
