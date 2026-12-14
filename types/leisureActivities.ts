import type { RankedDeckState } from "./rankedDeck";

export type LeisureActivityLevel =
  | "do-often"
  | "want-more"
  | "used-to"
  | "never-tried"
  | "not-interested";

export type LeisureActivityBucket = LeisureActivityLevel | "unsorted";

export const LEISURE_ACTIVITY_LEVELS: LeisureActivityLevel[] = [
  "do-often",
  "want-more",
  "used-to",
  "never-tried",
  "not-interested",
];

export const TOP_LEISURE_BUCKETS: LeisureActivityLevel[] = [
  "do-often",
  "want-more",
  "used-to",
];

export const RANK_ELIGIBLE_BUCKET: LeisureActivityLevel = "do-often";

export type FrequencyLevel = "active" | "occasional" | "not-active";

export const FREQUENCY_LEVELS: FrequencyLevel[] = [
  "active",
  "occasional",
  "not-active",
];

export {
  RANK_SIZES,
  DEFAULT_RANK_SIZE,
  type RankSize,
} from "./rankedDeck";

export type LeisureGroup =
  | "priority"
  | "keep-active"
  | "develop"
  | "release";

export const LEISURE_GROUPS_ORDERED: LeisureGroup[] = [
  "priority",
  "keep-active",
  "develop",
  "release",
];

export const MIN_PER_LEISURE_BUCKET = 3;

/** `buckets` = activity level, `rating` = frequency. */
export type LeisureActivitiesState = RankedDeckState<
  LeisureActivityLevel,
  FrequencyLevel
>;
