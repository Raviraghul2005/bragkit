# Launch clips

Short clips of each component's signature moment, for posts on X. Recorded with Playwright in Edge by `scripts/record-clips.mjs` from the unlinked page `/clip/<slug>`: one component, large, on a plain page. Every component has four files:

- `<slug>-square-light.webm` and `<slug>-square-dark.webm`: 1080 × 1080
- `<slug>-wide-light.webm` and `<slug>-wide-dark.webm`: 1280 × 720

This folder is not part of the npm package (the package only ships `dist`).

## The best 10 for X

In the order I would post them. Each clip is 5 to 8 seconds and loops well.

| # | Component | Files | What happens | A plain line to post with it |
|---|---|---|---|---|
| 1 | Pull Chain | `pull-chain-square-dark.webm` | Pull the lamp's chain and the whole page switches between dark and light. | A dark mode switch you pull. React, one import. |
| 2 | Take a Number | `take-a-number-square-light.webm` | Type an email, press the button, a numbered ticket pops out of the deli machine. | A waitlist form that hands you a ticket. |
| 3 | Combination Lock | `combination-lock-square-dark.webm` | Type the code: each roller turns to its digit and the shackle springs open. | A one-time code input that unlocks. |
| 4 | Vending Machine | `vending-machine-square-light.webm` | Pick a plan: the coil turns, the packet drops, the plan lands in the tray. | A pricing table you buy from. |
| 5 | Fortune Cookie | `fortune-cookie-square-light.webm` | Press Accept: the cookie cracks and the fortune unrolls. Decline cracks it too. | A cookie banner that is an actual cookie. |
| 6 | Rubber Stamp | `rubber-stamp-wide-light.webm` | Press copy: the stamp comes down and leaves "Copied" in red ink. | A copy button with a rubber stamp. |
| 7 | Launch Button | `launch-button-square-dark.webm` | Flip up the safety cover, press the big button, it lights up. | For the one button that matters. |
| 8 | Paper Plane | `paper-plane-wide-light.webm` | A toast flies in as a paper plane and unfolds into a note, creases and all. | Toasts, but they fly in. |
| 9 | Mail Slot | `mail-slot-square-light.webm` | Drop a file: the letterbox flap swings in and the letter slides through. | A file upload with a letterbox. |
| 10 | Gear Shift | `gear-shift-wide-dark.webm` | Monthly, yearly: the lever throws across the gate with a clunk. | A segmented control with a gear stick. |

Also good: Marquee Sign (bulbs chasing), Wax Seal (a like button in red wax), Star Stickers, Filing Cabinet, Card Fan, Service Bell, Flap Stats, Tape Measure, Printout.

## Posting on X

X takes MP4, not WebM. To turn a clip into an MP4 with any normal ffmpeg:

```
ffmpeg -i pull-chain-square-dark.webm -c:v libx264 -pix_fmt yuv420p -crf 20 pull-chain-square-dark.mp4
```

## Recording them again

Start the site (`npm run dev`, or `node scripts/dev-alt.mjs` for port 3100), then:

```
node scripts/record-clips.mjs http://localhost:3100            # every clip
node scripts/record-clips.mjs http://localhost:3100 pull-chain # just one
```

It needs `playwright-core` (a dev dependency), Microsoft Edge, and Playwright's ffmpeg (`npx playwright-core install ffmpeg`).
