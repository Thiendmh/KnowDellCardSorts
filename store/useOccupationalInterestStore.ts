"use client";

import {
  type ExposureLevel,
  type InterestLevel,
  INTEREST_LEVELS,
  TOP_INTEREST_BUCKETS,
  MIN_PER_INTEREST_BUCKET,
  RANK_ELIGIBLE_INTEREST_BUCKET,
} from "@/types/occupationalInterest";
import { occupationalInterestCards } from "@/data/occupationalInterestCards";
import { createRankedDeckStore } from "./createRankedDeckStore";

export const useOccupationalInterestStore = createRankedDeckStore<
  InterestLevel,
  ExposureLevel
>({
  storageKey: "occupational-interest-v1",
  cardIds: occupationalInterestCards.map((c) => c.id),
  levels: INTEREST_LEVELS,
  ratedBuckets: TOP_INTEREST_BUCKETS,
  rankEligibleBucket: RANK_ELIGIBLE_INTEREST_BUCKET,
  minPerBucket: MIN_PER_INTEREST_BUCKET,
  legacyKeys: { buckets: "interestBuckets", rating: "exposure" },
});
