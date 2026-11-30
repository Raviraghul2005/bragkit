// Every exhibit in the collection, in catalogue order. The website builds /exhibits from this list:
// add an exhibit here (and to index.ts and styles.css) and it appears on the site.
import type { Category, ExhibitMeta } from "./internal/meta";
import { meta as nowPlaying } from "./exhibits/now-playing/meta";
import { meta as localTime } from "./exhibits/local-time/meta";
import { meta as statusCard } from "./exhibits/status-card/meta";
import { meta as techStack } from "./exhibits/tech-stack/meta";
import { meta as openForWork } from "./exhibits/open-for-work/meta";
import { meta as contributionAlmanac } from "./exhibits/contribution-almanac/meta";
import { meta as statsPlaque } from "./exhibits/stats-plaque/meta";
import { meta as callingCards } from "./exhibits/calling-cards/meta";
import { meta as signature } from "./exhibits/signature/meta";
import { meta as visitorsBook } from "./exhibits/visitors-book/meta";
import { meta as headCount } from "./exhibits/head-count/meta";
import { meta as postcard } from "./exhibits/postcard/meta";
import { meta as currentlyReading } from "./exhibits/currently-reading/meta";
import { meta as polaroidStack } from "./exhibits/polaroid-stack/meta";
import { meta as deskSetup } from "./exhibits/desk-setup/meta";
import { meta as punchCard } from "./exhibits/punch-card/meta";
import { meta as admissionTicket } from "./exhibits/admission-ticket/meta";
import { meta as receipt } from "./exhibits/receipt/meta";
import { meta as priceTag } from "./exhibits/price-tag/meta";
import { meta as boardingPass } from "./exhibits/boarding-pass/meta";
import { meta as stickyNote } from "./exhibits/sticky-note/meta";
import { meta as envelope } from "./exhibits/envelope/meta";
import { meta as clipboard } from "./exhibits/clipboard/meta";
import { meta as missingPoster } from "./exhibits/missing-poster/meta";
import { meta as cassette } from "./exhibits/cassette/meta";
import { meta as gauge } from "./exhibits/gauge/meta";
import { meta as tallyCounter } from "./exhibits/tally-counter/meta";
import { meta as typewriter } from "./exhibits/typewriter/meta";
import { meta as recordPlayer } from "./exhibits/record-player/meta";
import { meta as coupon } from "./exhibits/coupon/meta";
import { meta as bankCard } from "./exhibits/bank-card/meta";
import { meta as countdownClock } from "./exhibits/countdown-clock/meta";
import { meta as nameBadge } from "./exhibits/name-badge/meta";
import { meta as scheduleBoard } from "./exhibits/schedule-board/meta";
import { meta as luggageTag } from "./exhibits/luggage-tag/meta";
import { meta as mapPin } from "./exhibits/map-pin/meta";
import { meta as kettle } from "./exhibits/kettle/meta";
import { meta as emptyBox } from "./exhibits/empty-box/meta";
import { meta as badgeBoard } from "./exhibits/badge-board/meta";
import { meta as achievementMedal } from "./exhibits/achievement-medal/meta";
import { meta as progressJar } from "./exhibits/progress-jar/meta";
import { meta as shoppingBag } from "./exhibits/shopping-bag/meta";
import { meta as ratingKnob } from "./exhibits/rating-knob/meta";
import { meta as goalThermometer } from "./exhibits/goal-thermometer/meta";
import { meta as scratchCard } from "./exhibits/scratch-card/meta";
import { meta as rsvpCard } from "./exhibits/rsvp-card/meta";
import { meta as piggyBank } from "./exhibits/piggy-bank/meta";
import { meta as menuBoard } from "./exhibits/menu-board/meta";
import { meta as passportStamps } from "./exhibits/passport-stamps/meta";
import { meta as walkieTalkie } from "./exhibits/walkie-talkie/meta";
import { meta as backSoonSign } from "./exhibits/back-soon-sign/meta";
import { meta as radioDial } from "./exhibits/radio-dial/meta";
import { meta as filmStrip } from "./exhibits/film-strip/meta";
import { meta as flapStats } from "./exhibits/flap-stats/meta";
import { meta as balanceScale } from "./exhibits/balance-scale/meta";
import { meta as pullChain } from "./exhibits/pull-chain/meta";
import { meta as combinationLock } from "./exhibits/combination-lock/meta";
import { meta as rubberStamp } from "./exhibits/rubber-stamp/meta";
import { meta as takeANumber } from "./exhibits/take-a-number/meta";
import { meta as vendingMachine } from "./exhibits/vending-machine/meta";
import { meta as fortuneCookie } from "./exhibits/fortune-cookie/meta";
import { meta as launchButton } from "./exhibits/launch-button/meta";
import { meta as paperPlane } from "./exhibits/paper-plane/meta";
import { meta as lightSwitch } from "./exhibits/light-switch/meta";
import { meta as fader } from "./exhibits/fader/meta";
import { meta as presetButtons } from "./exhibits/preset-buttons/meta";
import { meta as gearShift } from "./exhibits/gear-shift/meta";
import { meta as mailSlot } from "./exhibits/mail-slot/meta";
import { meta as rolodex } from "./exhibits/rolodex/meta";
import { meta as mailbox } from "./exhibits/mailbox/meta";
import { meta as filingCabinet } from "./exhibits/filing-cabinet/meta";
import { meta as tapeMeasure } from "./exhibits/tape-measure/meta";
import { meta as metroLine } from "./exhibits/metro-line/meta";
import { meta as serviceBell } from "./exhibits/service-bell/meta";
import { meta as tickerTape } from "./exhibits/ticker-tape/meta";
import { meta as printout } from "./exhibits/printout/meta";
import { meta as padlock } from "./exhibits/padlock/meta";
import { meta as wallCalendar } from "./exhibits/wall-calendar/meta";
import { meta as hourglass } from "./exhibits/hourglass/meta";
import { meta as circuitBreaker } from "./exhibits/circuit-breaker/meta";
import { meta as waxSeal } from "./exhibits/wax-seal/meta";
import { meta as folderTabs } from "./exhibits/folder-tabs/meta";
import { meta as telegraph } from "./exhibits/telegraph/meta";
import { meta as labelMaker } from "./exhibits/label-maker/meta";
import { meta as marqueeSign } from "./exhibits/marquee-sign/meta";
import { meta as magnifier } from "./exhibits/magnifier/meta";
import { meta as giftTags } from "./exhibits/gift-tags/meta";
import { meta as starStickers } from "./exhibits/star-stickers/meta";
import { meta as corkBoard } from "./exhibits/cork-board/meta";
import { meta as cardFan } from "./exhibits/card-fan/meta";
import { meta as slideProjector } from "./exhibits/slide-projector/meta";
import { meta as tickBox } from "./exhibits/tick-box/meta";
import { meta as logbook } from "./exhibits/logbook/meta";
import { meta as indexCards } from "./exhibits/index-cards/meta";
import { meta as cautionBarrier } from "./exhibits/caution-barrier/meta";
// @imports-end

export type { Category, ExhibitMeta, PropSpec } from "./internal/meta";

const all: ExhibitMeta[] = [
  nowPlaying,
  localTime,
  statusCard,
  techStack,
  openForWork,
  contributionAlmanac,
  statsPlaque,
  callingCards,
  signature,
  visitorsBook,
  headCount,
  postcard,
  currentlyReading,
  polaroidStack,
  deskSetup,
  punchCard,
  admissionTicket,
  receipt,
  priceTag,
  boardingPass,
  stickyNote,
  envelope,
  clipboard,
  missingPoster,
  cassette,
  gauge,
  tallyCounter,
  typewriter,
  recordPlayer,
  coupon,
  bankCard,
  countdownClock,
  nameBadge,
  scheduleBoard,
  luggageTag,
  mapPin,
  kettle,
  emptyBox,
  badgeBoard,
  achievementMedal,
  progressJar,
  shoppingBag,
  ratingKnob,
  goalThermometer,
  scratchCard,
  rsvpCard,
  piggyBank,
  menuBoard,
  passportStamps,
  walkieTalkie,
  backSoonSign,
  radioDial,
  filmStrip,
  flapStats,
  balanceScale,
  pullChain,
  combinationLock,
  rubberStamp,
  takeANumber,
  vendingMachine,
  fortuneCookie,
  launchButton,
  paperPlane,
  lightSwitch,
  fader,
  presetButtons,
  gearShift,
  mailSlot,
  rolodex,
  mailbox,
  filingCabinet,
  tapeMeasure,
  metroLine,
  serviceBell,
  tickerTape,
  printout,
  padlock,
  wallCalendar,
  hourglass,
  circuitBreaker,
  waxSeal,
  folderTabs,
  telegraph,
  labelMaker,
  marqueeSign,
  magnifier,
  giftTags,
  starStickers,
  corkBoard,
  cardFan,
  slideProjector,
  tickBox,
  logbook,
  indexCards,
  cautionBarrier,
  // @list-end
];

export const registry: readonly ExhibitMeta[] = all.sort((a, b) => a.number.localeCompare(b.number));

/** The categories, in the order the website shows them. */
export const categories: readonly CategoryInfo[] = [
  { slug: "controls", name: "Controls", line: "Switches, sliders, knobs and choices: real form controls you can touch." },
  { slug: "forms", name: "Forms and input", line: "Codes, passwords, uploads, dates, selects, and send and copy buttons." },
  { slug: "landing", name: "Landing page", line: "Waitlists, pricing, FAQs, testimonials, newsletters and cookie banners." },
  { slug: "status", name: "Feedback and status", line: "Toasts, loaders, progress, steps, errors, empty states and 404 pages." },
  { slug: "ai", name: "AI apps", line: "Prompt boxes, thinking states, streamed answers, suggestions and model pickers." },
  { slug: "shop", name: "Shop and pay", line: "Prices, receipts, coupons, cards, carts and loyalty cards." },
  { slug: "events", name: "Events and travel", line: "Tickets, badges, countdowns, schedules, boarding passes and places." },
  { slug: "data", name: "Data and progress", line: "Counters, gauges, goals and rewards for dashboards and landing pages." },
  { slug: "media", name: "Music and media", line: "Players, playlists and galleries." },
  { slug: "personal", name: "Personal", line: "Portfolios, personal sites and link-in-bio pages." },
];

export interface CategoryInfo {
  slug: Category;
  /** "Shop and pay". */
  name: string;
  /** Who it is for, one line. */
  line: string;
}

/** The components of one category, in catalogue order. */
export function inCategory(slug: string): ExhibitMeta[] {
  return registry.filter((m) => m.category === slug);
}
