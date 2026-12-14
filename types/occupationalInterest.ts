import type { RankedDeckState } from "./rankedDeck";

export type InterestLevel =
  | "very-high"
  | "high"
  | "medium"
  | "low"
  | "none";

export type InterestBucket = InterestLevel | "unsorted";

export const INTEREST_LEVELS: InterestLevel[] = [
  "very-high",
  "high",
  "medium",
  "low",
  "none",
];

// The 3 top buckets require an exposure rating in step 3.
export const TOP_INTEREST_BUCKETS: InterestLevel[] = [
  "very-high",
  "high",
  "medium",
];

export type ExposureLevel = "experienced" | "explored" | "none";

export const EXPOSURE_LEVELS: ExposureLevel[] = [
  "experienced",
  "explored",
  "none",
];

export {
  RANK_SIZES,
  DEFAULT_RANK_SIZE,
  type RankSize,
} from "./rankedDeck";

export type InterestGroup =
  | "pursue-now"
  | "explore-deep"
  | "consider"
  | "skip";

export const INTEREST_GROUPS_ORDERED: InterestGroup[] = [
  "pursue-now",
  "explore-deep",
  "consider",
  "skip",
];

// Minimum cards required per interest bucket. Prevents "dump into one bucket".
// Also the floor that makes even the smallest RankSize (3) feasible.
export const MIN_PER_INTEREST_BUCKET = 3;

// Only "very-high" cards can be ranked into the top N.
export const RANK_ELIGIBLE_INTEREST_BUCKET: InterestLevel = "very-high";

/** `buckets` = interest level, `rating` = exposure. */
export type OccupationalInterestState = RankedDeckState<
  InterestLevel,
  ExposureLevel
>;
