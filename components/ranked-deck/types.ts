import type { LucideIcon } from "lucide-react";
import type { Card } from "@/types";
import type { Dict } from "@/i18n";
import type { RankedDeckState } from "@/types/rankedDeck";
import type { RankedDeckStoreHook } from "@/store/createRankedDeckStore";

export type RankedDeckId = "interests" | "leisure";

type Base = Dict["interests"];
type Labelled<T> = Record<string, T>;

/** The deck's i18n namespace, normalised so shared screens don't care which deck it is. */
export interface RankedDeckStrings {
  common: Base["common"];
  landing: Base["landing"];
  sort: Base["sort"];
  rank: Base["rank"];
  /** Step 4: exposure (interests) / frequency (leisure). */
  rating: Base["exposure"];
  results: Omit<Base["results"], "exposureBadge"> & {
    ratingBadge: (label: string) => string;
  };
  reset: Base["reset"];
  clipboard: Base["clipboard"];
  levels: Labelled<{ label: string; short: string }>;
  ratingLevels: Labelled<{ label: string; description: string }>;
  groups: Labelled<{ label: string; description: string }>;
}

/**
 * Everything that differs between the two "sort → rank → rate → results" decks.
 * Level / group ids are plain strings here; each deck file keeps the precise
 * unions and narrows at its own boundary.
 */
export interface RankedDeckDef {
  id: RankedDeckId;
  color: string;
  textColor: string;
  routes: {
    home: string;
    sort: string;
    rank: string;
    rating: string;
    results: string;
  };
  cards: Card[];
  useStore: RankedDeckStoreHook;

  levels: string[];
  /** Buckets rated in step 4. */
  ratedBuckets: string[];
  rankEligibleBucket: string;
  /** Buckets whose label takes the deck colour. */
  highlightLevels: string[];
  /** Bucket whose label is shown in red. */
  negativeLevel: string;
  minPerBucket: number;
  /** Tailwind classes per level for the tap-to-assign options. */
  levelOptionClass: Record<string, string>;
  ratingLevels: string[];

  groupsOrdered: string[];
  /** Results group holding the ranked top N (numbered, open by default). */
  rankedGroup: string;
  /** Results group that never shows a rating badge. */
  unratedGroup: string;
  groupStyle: Record<string, string>;
  groupIcons: Record<string, string>;
  landingStepIcons: LucideIcon[];

  strings: (t: Dict) => RankedDeckStrings;
  groupCards: (state: RankedDeckState) => Record<string, Card[]>;
  buildInsights: (
    state: RankedDeckState,
    t: Dict,
  ) => { headline: string; tips: string[] };
}
