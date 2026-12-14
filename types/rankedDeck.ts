// Shared shape for the "sort → rank top N → rate → results" decks
// (Occupational Interests, Leisure Activities).

export type RankSize = 3 | 5 | 8;
export const RANK_SIZES: RankSize[] = [3, 5, 8];
export const DEFAULT_RANK_SIZE: RankSize = 5;

export type DeckBucket<L extends string> = L | "unsorted";

export interface RankedDeckState<
  L extends string = string,
  R extends string = string,
> {
  /** cardId → sort bucket */
  buckets: Record<string, DeckBucket<L>>;
  rankSize: RankSize;
  rankedTopN: string[];
  /** cardId → second-axis rating (exposure / frequency); sparse */
  rating: Record<string, R>;
  currentStep: 1 | 2 | 3 | 4 | 5;
  lastUpdatedAt: number;
}
