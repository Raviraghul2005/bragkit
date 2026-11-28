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

(Added as the work goes.)

## Components

Scores: the 8 questions in `COLLECTION.md`, then question 9, "Would this look right on a stranger's website that is not in our style?". Sizes are the component imported alone, minified and gzipped, without React.

| No. | Component | Category | Status | Scores (1–9) | JS gzip | CSS gzip | Notes |
|---|---|---|---|---|---|---|---|

## The name

(Written at the end.)

## Skipped and ideas for later

(Added as the work goes.)
