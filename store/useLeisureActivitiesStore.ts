"use client";

import {
  type FrequencyLevel,
  type LeisureActivityLevel,
  LEISURE_ACTIVITY_LEVELS,
  TOP_LEISURE_BUCKETS,
  MIN_PER_LEISURE_BUCKET,
  RANK_ELIGIBLE_BUCKET,
} from "@/types/leisureActivities";
import { leisureActivityCards } from "@/data/leisureActivityCards";
import { createRankedDeckStore } from "./createRankedDeckStore";

export const useLeisureActivitiesStore = createRankedDeckStore<
  LeisureActivityLevel,
  FrequencyLevel
>({
  storageKey: "leisure-activities-v1",
  cardIds: leisureActivityCards.map((c) => c.id),
  levels: LEISURE_ACTIVITY_LEVELS,
  ratedBuckets: TOP_LEISURE_BUCKETS,
  rankEligibleBucket: RANK_ELIGIBLE_BUCKET,
  minPerBucket: MIN_PER_LEISURE_BUCKET,
  legacyKeys: { buckets: "activityBuckets", rating: "frequency" },
});
