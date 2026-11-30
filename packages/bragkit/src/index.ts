// bragkit: the collection. Every exhibit and primitive is a named export, and each exhibit
// is also its own entry (bragkit/now-playing), so bundlers only ship what you import.
// Styles: import "bragkit/styles.css" once.

export type { BaseProps, BragStyle, Theme, Tone, ToneProps, Variant } from "./internal/base";
export type { Category, ExhibitMeta, PropSpec } from "./internal/meta";

// Primitives
export { Case, Placard, Plinth, Hang, Medal, LiveDot } from "./primitives/index";
export type { CaseProps, PlacardProps, PlinthProps, HangProps, MedalProps, LiveDotProps } from "./primitives/index";
export { BrassPlate } from "./primitives/BrassPlate";
export type { BrassPlateProps } from "./primitives/BrassPlate";

// Exhibits
export { NowPlaying } from "./exhibits/now-playing/NowPlaying";
export type { NowPlayingProps } from "./exhibits/now-playing/NowPlaying";
export { LocalTime } from "./exhibits/local-time/LocalTime";
export type { LocalTimeProps } from "./exhibits/local-time/LocalTime";
export { StatusCard } from "./exhibits/status-card/StatusCard";
export type { StatusCardProps } from "./exhibits/status-card/StatusCard";
export { TechStack, TechKeyboard } from "./exhibits/tech-stack/TechStack";
export type { TechStackProps, TechKeyboardProps, TechItem, Logo } from "./exhibits/tech-stack/TechStack";
export { OpenForWork } from "./exhibits/open-for-work/OpenForWork";
export type { OpenForWorkProps } from "./exhibits/open-for-work/OpenForWork";
export { ContributionAlmanac, fetchGitHubContributions } from "./exhibits/contribution-almanac/ContributionAlmanac";
export type { ContributionAlmanacProps, Contribution } from "./exhibits/contribution-almanac/ContributionAlmanac";
export { StatsPlaque } from "./exhibits/stats-plaque/StatsPlaque";
export type { StatsPlaqueProps, Stat } from "./exhibits/stats-plaque/StatsPlaque";
export { CallingCards } from "./exhibits/calling-cards/CallingCards";
export type { CallingCardsProps, CallingCard } from "./exhibits/calling-cards/CallingCards";
export { Signature } from "./exhibits/signature/Signature";
export type { SignatureProps } from "./exhibits/signature/Signature";
export { VisitorsBook } from "./exhibits/visitors-book/VisitorsBook";
export type { VisitorsBookProps, BookEntry } from "./exhibits/visitors-book/VisitorsBook";
export { HeadCount } from "./exhibits/head-count/HeadCount";
export type { HeadCountProps } from "./exhibits/head-count/HeadCount";
export { Postcard } from "./exhibits/postcard/Postcard";
export type { PostcardProps } from "./exhibits/postcard/Postcard";
export { CurrentlyReading } from "./exhibits/currently-reading/CurrentlyReading";
export type { CurrentlyReadingProps } from "./exhibits/currently-reading/CurrentlyReading";
export { PolaroidStack } from "./exhibits/polaroid-stack/PolaroidStack";
export type { PolaroidStackProps, Polaroid } from "./exhibits/polaroid-stack/PolaroidStack";
export { DeskSetup } from "./exhibits/desk-setup/DeskSetup";
export type { DeskSetupProps, DeskItem, DeskKind } from "./exhibits/desk-setup/DeskSetup";
export { PunchCard } from "./exhibits/punch-card/PunchCard";
export type { PunchCardProps, PunchCardLabels } from "./exhibits/punch-card/PunchCard";
export { AdmissionTicket } from "./exhibits/admission-ticket/AdmissionTicket";
export type { AdmissionTicketProps, AdmissionTicketLabels } from "./exhibits/admission-ticket/AdmissionTicket";
export { Receipt } from "./exhibits/receipt/Receipt";
export type { ReceiptProps, ReceiptItem, ReceiptLabels } from "./exhibits/receipt/Receipt";
export { PriceTag } from "./exhibits/price-tag/PriceTag";
export type { PriceTagProps, PriceTagLabels } from "./exhibits/price-tag/PriceTag";
export { BoardingPass } from "./exhibits/boarding-pass/BoardingPass";
export type { BoardingPassProps, BoardingPassLabels } from "./exhibits/boarding-pass/BoardingPass";
export { StickyNote } from "./exhibits/sticky-note/StickyNote";
export type { StickyNoteProps, StickyNoteLabels, StickyNoteAction } from "./exhibits/sticky-note/StickyNote";
export { Envelope } from "./exhibits/envelope/Envelope";
export type { EnvelopeProps, EnvelopeLabels } from "./exhibits/envelope/Envelope";
export { Clipboard } from "./exhibits/clipboard/Clipboard";
export type { ClipboardProps, ClipboardItem, ClipboardLabels } from "./exhibits/clipboard/Clipboard";
export { MissingPoster } from "./exhibits/missing-poster/MissingPoster";
export type { MissingPosterProps, PosterLink, MissingPosterLabels } from "./exhibits/missing-poster/MissingPoster";
export { Cassette } from "./exhibits/cassette/Cassette";
export type { CassetteProps, CassetteLabels } from "./exhibits/cassette/Cassette";
export { Gauge } from "./exhibits/gauge/Gauge";
export type { GaugeProps } from "./exhibits/gauge/Gauge";
export { TallyCounter } from "./exhibits/tally-counter/TallyCounter";
export type { TallyCounterProps, TallyCounterLabels } from "./exhibits/tally-counter/TallyCounter";
export { Typewriter } from "./exhibits/typewriter/Typewriter";
export type { TypewriterProps } from "./exhibits/typewriter/Typewriter";
export { RecordPlayer } from "./exhibits/record-player/RecordPlayer";
export type { RecordPlayerProps, RecordPlayerLabels } from "./exhibits/record-player/RecordPlayer";
export { Coupon } from "./exhibits/coupon/Coupon";
export type { CouponProps, CouponLabels } from "./exhibits/coupon/Coupon";
export { BankCard } from "./exhibits/bank-card/BankCard";
export type { BankCardProps, BankCardLabels } from "./exhibits/bank-card/BankCard";
export { CountdownClock } from "./exhibits/countdown-clock/CountdownClock";
export type { CountdownClockProps, CountdownClockLabels } from "./exhibits/countdown-clock/CountdownClock";
export { NameBadge } from "./exhibits/name-badge/NameBadge";
export type { NameBadgeProps } from "./exhibits/name-badge/NameBadge";
export { ScheduleBoard } from "./exhibits/schedule-board/ScheduleBoard";
export type { ScheduleBoardProps, ScheduleItem, ScheduleBoardLabels } from "./exhibits/schedule-board/ScheduleBoard";
export { LuggageTag } from "./exhibits/luggage-tag/LuggageTag";
export type { LuggageTagProps, LuggageTagLabels } from "./exhibits/luggage-tag/LuggageTag";
export { MapPin } from "./exhibits/map-pin/MapPin";
export type { MapPinProps, MapPinLabels } from "./exhibits/map-pin/MapPin";
export { Kettle } from "./exhibits/kettle/Kettle";
export type { KettleProps } from "./exhibits/kettle/Kettle";
export { EmptyBox } from "./exhibits/empty-box/EmptyBox";
export type { EmptyBoxProps, EmptyBoxAction } from "./exhibits/empty-box/EmptyBox";
export { BadgeBoard } from "./exhibits/badge-board/BadgeBoard";
export type { BadgeBoardProps, Badge, BadgeBoardLabels } from "./exhibits/badge-board/BadgeBoard";
export { AchievementMedal } from "./exhibits/achievement-medal/AchievementMedal";
export type { AchievementMedalProps, AchievementMedalLabels } from "./exhibits/achievement-medal/AchievementMedal";
export { ProgressJar } from "./exhibits/progress-jar/ProgressJar";
export type { ProgressJarProps, ProgressJarLabels } from "./exhibits/progress-jar/ProgressJar";
export { ShoppingBag } from "./exhibits/shopping-bag/ShoppingBag";
export type { ShoppingBagProps, ShoppingBagLabels } from "./exhibits/shopping-bag/ShoppingBag";
export { RatingKnob } from "./exhibits/rating-knob/RatingKnob";
export type { RatingKnobProps } from "./exhibits/rating-knob/RatingKnob";
export { GoalThermometer } from "./exhibits/goal-thermometer/GoalThermometer";
export type { GoalThermometerProps, GoalThermometerLabels } from "./exhibits/goal-thermometer/GoalThermometer";
export { ScratchCard } from "./exhibits/scratch-card/ScratchCard";
export type { ScratchCardProps, ScratchCardLabels } from "./exhibits/scratch-card/ScratchCard";
export { RsvpCard } from "./exhibits/rsvp-card/RsvpCard";
export type { RsvpCardProps, RsvpCardLabels, RsvpOption } from "./exhibits/rsvp-card/RsvpCard";
export { PiggyBank } from "./exhibits/piggy-bank/PiggyBank";
export type { PiggyBankProps, PiggyBankLabels } from "./exhibits/piggy-bank/PiggyBank";
export { MenuBoard } from "./exhibits/menu-board/MenuBoard";
export type { MenuBoardProps, MenuBoardLabels, MenuPlan, MenuPeriod } from "./exhibits/menu-board/MenuBoard";
export { PassportStamps } from "./exhibits/passport-stamps/PassportStamps";
export type { PassportStampsProps, PassportStampsLabels, PassportStamp } from "./exhibits/passport-stamps/PassportStamps";
export { WalkieTalkie } from "./exhibits/walkie-talkie/WalkieTalkie";
export type { WalkieTalkieProps, WalkieTalkieLabels } from "./exhibits/walkie-talkie/WalkieTalkie";
// @exhibits-end


export const version = "0.3.0";
