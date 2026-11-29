# Expansion log

The running record of Bragkit 2.0 (brief: `EXPANSION.md`, plan: `EXPANSION-PLAN.md`). If a session stops, the next one starts with: "Read EXPANSION.md and EXPANSION-LOG.md, then continue where you stopped."

## State report (audit, 28 Nov 2026)

**What exists.** 15 components in `packages/bragkit` (Now Playing, Local Time, Status Card, Tech Stack Keyboard, Open For Work, Currently Reading, Contribution Almanac, Stats Plaque, Polaroid Stack, Calling Cards, Signature, Postcard, Desk Setup, Visitors' Book, Head Count), seven primitives, a registry, one entry per component, render tests. All aimed at developer portfolios, grouped in four "wings" shown on the site as Right now, Your work, About you and Visitors.

**What the site shows.** A landing page (hanging frames on a brass rail, six highlights, a "see it on your site" preview, the cobalt developer case, FAQ, guestbook and sponsors, the golden ticket, the blue footer), `/exhibits` (an even grid with a category filter), a page per component at `/exhibits/[slug]`, `/docs`, and an unlinked review sheet per component at `/sheet/[slug]`. Every widget on the site is a real imported component.

**Build and tests.** `npm run build` passes (36 pages). 164 tests pass. Type checks pass.

**Screenshots** at 1440, 1024 and 390px, light and dark (headless Edge through the DevTools protocol, script kept outside the repo). Honest reading:

- The page is in good shape: calm type, the hero rail and frames, the brass plate and the footer all hold up in both themes and at phone width.
- The message is only about portfolios ("Interactive React components for your portfolio"). That is the main thing to change.
- The Now Playing demo printed a real album cover with a photo of a real person.
- No dark switch on the site, although the dark tokens were complete.
- Counters started at zero off screen and only rolled up when they reached 60% visibility, so a fast scroll showed zeros.

## Phase 1 fixes (28 Nov)

- **Counters.** `useReveal` no longer has a hidden "wait" state. The finished value is always what is on the page. The entrance plays when a component is on screen at mount, or when it starts to scroll into view (at most half visible). A jump or fast scroll that lands on it fully visible skips the entrance and leaves the real value. Head Count's roll is now a CSS animation from zero (`backwards` fill), Stats Plaque and Status Card start their count and flip before the browser paints. The Almanac, Local Time and Signature lost their "hide until seen" rules; their animations already start from an earlier state. Checked in the browser: a jump to the Head Count shows 01284 at once; a slow scroll plays the roll.
- **Dark switch.** A sun/moon button in the nav. A small script in `<head>` sets `data-theme` on `<html>` before the page paints: the saved choice, or the system setting on a first visit. The choice is saved in `localStorage` (`bk-theme`). Fits the 320px nav.
- **Now Playing demo** uses the drawn sleeve. `now-playing-cover.png` is deleted. The Frankenstein frontispiece on Currently Reading stays: it is a public-domain engraving, not album art or a photo of a real person.
- **Old CSS removed** from `globals.css`: `.floor-*`, `.np-*`, `.deck*`, `.soon*`, `.mini*`, and the other rules only they used (`.np`, `.floor`, `.case-np`, `.acq-head`, `.wl`, `.ft`). 213 lines.
- **Ready for `npm publish`.** The name `bragkit` is still free on npm (checked 28 Nov). `npm pack --dry-run` packs 243 files (476 kB): dist, README, LICENSE. `prepublishOnly` runs type checks, tests and the build. Not published.

## Decisions

- **Nine categories** (see `EXPANSION-PLAN.md`): Commerce and Payments are merged into Shop and pay, because they serve the same sites. Six of the first fifteen moved out of Personal to where a stranger would look for them.
- **`meta.wing` became `meta.category`**, plus `meta.useFor` (two to four real uses). `categories` and `inCategory()` come from `bragkit/registry`. A test keeps category slugs and component slugs apart, because both live under `/components/`.
- **One URL space.** `/components/<slug>` is a category page when the slug is a category, otherwise a component page. `/exhibits` and `/exhibits/<slug>` redirect there (permanent).
- **A category shows on its own once it has four components.** Until then its components sit in a "More components" section on `/components`.
- **Match my brand.** `--bk-radius` (default `0.75em`) is the base corner: every corner in every component is now a share of it (27 rules in the first fifteen were rewritten mechanically, same look by default). The display font falls back to `--bk-font-sans` (`--bk-display` in `base.css`), so one font setting changes titles too; the site no longer pins `--bk-font-display`. `--bk-accent` was already there.
- **Paper objects keep their own ink.** On paper, card and envelope objects the `plain` accent falls back to the paper's ink (`--bk-on-case`), not the room's ink, so nothing turns white-on-cream in the dark theme.
- **Replaceable words.** Every fixed word is a prop with an English default. Components with several take `labels` (helpers `words()` and `fill()` in `internal/base.ts`; `{name}` holes are filled in). The first fifteen were retrofitted. Partial: the Almanac's readout sentence ("Busiest on Tuesdays · active on 210 days") is still composed in English, and dates there are formatted `en-GB`.
- **Defaults are neutral.** Every new component defaults to `tone="plain"`.
- **Headings.** A component that has a heading takes `level` (Missing Poster), instead of forcing an `h2`.
- **The site's demo handlers.** The site used to pass a do-nothing function for every function prop. Now only for event callbacks (`on…`), so helpers such as Receipt's `format` stay unset.
- **Review sheet.** `/sheet/<slug>` gained two rows for question 9 (another font, another accent and corner radius, on a grey and a dark-blue page) and takes `?p={...}` to show another state.
- **Tooling.** `scripts/check.sh` runs the package checks and a full site build in its own folder (`.next-build`), so a running dev server is not disturbed. The package watcher now watches `src` (it missed CSS-only changes), and `finish-build.mjs` marks the index as a client module when, under the watcher, a new component's code lands in it.
- **Lost Tag became Missing Poster** (No. 049). Price Tag already swings and Luggage Tag will flip, so a third tag would repeat a moment. A "missing" poster with tear-off strips gives a 404 page real links to tear.

## Size: one CSS variable, and a variant where the layout changes (29 Nov)

The owner asked to drop the S / M / L preview toggle and to keep a size option only where it changes the layout. I checked every component: in all of them `size` did nothing but set `--bk-scale` (0.8, 1, 1.25), so S, M and L were the same object zoomed. Decision:

- **`size` is gone** from every component and from `BaseProps` (the package is not published, so nobody depends on it). To make a component smaller or bigger, set `--bk-scale` (1 is normal) through `style` or your own CSS. Every length inside is in em, so the whole object scales together. The props table lists `--bk-scale` under the shared props.
- **`variant` exists only where the layout changes**, named by what it does: `"full" | "compact"`.
  - 001 Now Playing, `compact`: one row, a small sleeve with the record peeking out beside the song. For a sidebar or a footer.
  - 027 Admission Ticket, `compact`: the stub alone. For a wallet or a list of tickets. It still tears.
  - 039 Boarding Pass, `compact`: the band and the route only, no facts or barcode. For a list of trips.
- **Zoom only, no variant** (scale with `--bk-scale`): 003 Local Time, 004 Status Card, 005 Tech Stack Keyboard, 006 Open For Work, 007 Currently Reading, 009 Contribution Almanac, 012 Stats Plaque, 014 Polaroid Stack, 015 Calling Cards, 016 Signature, 017 Postcard, 018 Desk Setup, 019 Visitors' Book, 020 Head Count, 022 Punch Card, 023 Badge Board, 024 Achievement Medal, 025 Progress Jar, 028 Name Badge, 029 Countdown Clock, 030 Schedule Board, 032 Price Tag, 033 Receipt, 034 Coupon, 035 Bank Card, 041 Luggage Tag, 042 Map Pin, 043 Sticky Note, 044 Envelope, 045 Typewriter, 049 Missing Poster, 050 Kettle, 051 Clipboard, 052 Empty Box, 053 Cassette, 054 Record Player, 057 Gauge, 058 Tally Counter.
- Variants considered and not made yet, because the full object already works small: a one-line Status Card, a time-only Local Time, a totals-only Receipt. Ideas for later.

The component pages changed with it: no S / M / L, the stage hugs the component (no fixed 560px height), and an **On a page** toggle beside Light / Dark shows the component in a card on a plain sample site (a bar, a heading, grey text lines and the card, titled with the component's first use). Replay stays. The review sheet (`/sheet/<slug>`) shows scales 0.8, 1 and 1.25.

## Components

Scores: the 8 questions in `COLLECTION.md`, then question 9, "Would this look right on a stranger's website that is not in our style?". Sizes are the component imported alone, minified and gzipped, without React.

| No. | Component | Category | Status | Scores (1–9) | JS gzip | CSS gzip | Notes |
|---|---|---|---|---|---|---|---|
| 023 | Badge Board | Progress | done | 4.5 5 4.5 4.5 4.5 5 5 4.5 4.5 | | | Server component. Twelve built-in line icons (`internal/glyphs.ts`), shared with the medal. |
| 024 | Achievement Medal | Progress | done | 4.5 5 4.5 4.5 4.5 5 5 4.5 4.5 | | | Brass, because it is a medal. The state word was navy and too faint on a black page; now ink. |
| 025 | Progress Jar | Progress | done | 5 5 4.5 4.5 4.5 5 5 4.5 4.5 | | | One marble per unit up to 36, in three shades of the accent. A meter for screen readers. |
| 028 | Name Badge | Events | done (one fix) | 4.5 5 4.5 4 4.5 5 5 4.5 4.5 | | | The lanyard straps first crossed into an X; now a V. The clear sleeve looks grey on black. |
| 029 | Countdown Clock | Events | done (one fix) | 4.5 5 4.5 4.5 4 5 5 4.5 4.5 | | | Was 22em wide at md, too wide for a phone; now 17em. Dashes until mounted. |
| 030 | Schedule Board | Events | done | 4.5 4.5 4.5 4.5 4 5 5 5 4.5 | | | A real table. Rows flip down on view. |
| 041 | Luggage Tag | Travel | done (one fix) | 4.5 4.5 4.5 4.5 4.5 5 5 4.5 4.5 | | | The pressed-in word was too dark to read; lightened. The card behind the window is described to screen readers. |
| 042 | Map Pin | Travel | done | 5 5 4.5 4.5 4.5 5 5 4.5 4.5 | | | A drawn town, not a real map. Label sits on the side with more room. |
| 050 | Kettle | Status | done | 4.5 5 4.5 4.5 4.5 5 5 4.5 4.5 | | | The whistle only plays when it finishes on screen, not on a page that loads finished. |
| 052 | Empty Box | Status | done | 4 4.5 4 4.5 4.5 5 5 4.5 4.5 | | | Server component. The plainest of round two. |
| 022 | Punch Card | Progress | done | 4 4.5 4.5 4.5 4 5 5 4.5 4.5 | | | The punched hole shows a slightly darkened page colour, so it reads as a hole on any background. |
| 027 | Admission Ticket | Events | done | 4.5 4.5 4.5 4.5 4 5 5 4.5 4.5 | | | Drag past 45% of the stub's width tears it; a shorter drag springs back. Press works too (keyboard). |
| 032 | Price Tag | Shop | done | 4.5 4.5 4.5 4.5 4.5 5 5 4.5 4.5 | | | Default sale colour is a red; it follows `--bk-accent`. |
| 033 | Receipt | Shop | done | 4.5 4.5 4 4.5 4 5 4.5 4.5 4.5 | | | Feeds out in steps, one per printed line. `format` for real currency rules. |
| 039 | Boarding Pass | Travel | done | 5 5 4.5 4.5 4.5 5 5 4.5 5 | | | Server component. The plane rides an arm from the arc's centre, so it scales with the size. |
| 043 | Sticky Note | Messages | done | 4.5 4.5 4.5 4.5 4.5 5 4.5 4.5 4.5 | | | Plain is sticky-note yellow: the object's own colour. |
| 044 | Envelope | Messages | done (one redesign round) | 4.5 5 4.5 4.5 4 5 5 4.5 4.5 | | | The open flap first stuck out above the component's box; the envelope now leaves room for it. |
| 049 | Missing Poster | Status | done | 4.5 4.5 4.5 4.5 4 5 5 4.5 4.5 | | | Replaced the planned Lost Tag. Strips are real links. |
| 053 | Cassette | Media | done | 4.5 5 4.5 4.5 4.5 5 5 4.5 4.5 | | | Plays nothing itself; wire onToggle to your audio. |
| 054 | Record Player | Media | done | 4.5 5 4.5 4.5 4.5 5 5 4.5 4.5 | | | The arm's angle follows progress across the record. |
| 045 | Typewriter | Messages | done | 4.5 4.5 4.5 4.5 4 5 5 4.5 4.5 | | | Carriage moves 30% of the real distance so the paper stays in view. No bell. |
| 057 | Gauge | Data | done | 5 5 4.5 4.5 4.5 5 5 5 4.5 | | | A meter for screen readers. |
| 058 | Tally Counter | Data | done | 4.5 5 4.5 4.5 4.5 5 5 4.5 4.5 | | | Wraps after the last number the wheels show. |
| 034 | Coupon | Shop | done | 4.5 5 4.5 4.5 4.5 5 5 4.5 4.5 | | | The scissors run round the line on a CSS offset-path; browsers without it skip the run and still cut. |
| 035 | Bank Card | Shop | done | 4.5 5 4.5 4 4.5 5 5 4.5 5 | | | Never shows more than the last four digits. Plain takes the accent as the card colour. The graphite card is quiet on a black page (dark score 4). |
| 051 | Clipboard | Status | done | 4.5 4.5 4.5 4.5 4.5 5 5 4.5 4.5 | | | Real checkboxes. The line through the words wraps with the text. |

## The name

(Written at the end.)

## Where it stopped (28 Nov, usage limit)

Done: phase 1 fixes, the foundation, 17 new components (two of them not yet screenshot-reviewed: Coupon and Bank Card), the /components pages by category with search, category pages, redirects, review sheet.

Next, in order:
1. ~~Review Coupon and Bank Card~~ done 29 Nov.
2. ~~Round two~~ done 29 Nov: every category has at least four.
3. Website: landing page message and hero from several categories, categories section, `/theming` ("Make it match your site"), docs for categories, theming and shared props, nav/footer/README/meta.
4. The rest of `EXPANSION-PLAN.md`, then sizes (`npm run sizes -w bragkit`) into this table.
5. Update CLAUDE.md, PLAN.md, README; the note on the name.

## Skipped and ideas for later

- Commits: Cassette, Gauge and Tally Counter went into one commit, and Receipt's registry lines landed in the Price Tag commit.
