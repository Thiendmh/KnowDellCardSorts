import type { Card } from "@/types";
import type { OccupationalInterestState } from "@/types/occupationalInterest";
import type { LeisureActivitiesState } from "@/types/leisureActivities";

export function makeCards(ids: string[]): Card[] {
  return ids.map((id, i) => ({
    id,
    order: i + 1,
    en: `EN ${id}`,
    vi: `VI ${id}`,
    shortDescription: "",
    descriptionEn: "",
  }));
}

interface RankedInput<L extends string, R extends string> {
  buckets: Record<string, L | "unsorted">;
  rating?: Record<string, R>;
  ranked?: string[];
}

export function interestState(
  i: RankedInput<
    OccupationalInterestState["buckets"][string] & string,
    OccupationalInterestState["rating"][string]
  >,
): OccupationalInterestState {
  return {
    buckets: i.buckets as OccupationalInterestState["buckets"],
    rating: i.rating ?? {},
    rankedTopN: i.ranked ?? [],
    rankSize: 5,
    currentStep: 1,
    lastUpdatedAt: 0,
  };
}

export function leisureState(
  i: RankedInput<
    LeisureActivitiesState["buckets"][string] & string,
    LeisureActivitiesState["rating"][string]
  >,
): LeisureActivitiesState {
  return {
    buckets: i.buckets as LeisureActivitiesState["buckets"],
    rating: i.rating ?? {},
    rankedTopN: i.ranked ?? [],
    rankSize: 5,
    currentStep: 1,
    lastUpdatedAt: 0,
  };
}
