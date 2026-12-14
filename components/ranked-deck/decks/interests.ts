import { BarChart3, ListChecks, Telescope, Trophy } from "lucide-react";
import { occupationalInterestCards } from "@/data/occupationalInterestCards";
import { useOccupationalInterestStore } from "@/store/useOccupationalInterestStore";
import type { RankedDeckStoreHook } from "@/store/createRankedDeckStore";
import {
  EXPOSURE_LEVELS,
  INTEREST_GROUPS_ORDERED,
  INTEREST_LEVELS,
  MIN_PER_INTEREST_BUCKET,
  RANK_ELIGIBLE_INTEREST_BUCKET,
  TOP_INTEREST_BUCKETS,
  type InterestGroup,
  type InterestLevel,
  type OccupationalInterestState,
} from "@/types/occupationalInterest";
import { groupInterestsByCategory } from "@/lib/occupationalInterestScoring";
import { computeInterestInsights } from "@/lib/occupationalInterestInsights";
import type { RankedDeckDef } from "../types";

const NEUTRAL = "border-clay-oat bg-white text-clay-black hover:bg-clay-oat-light";
const TOP = "border-ube-300 bg-[#f3f0ff] text-ube-800 hover:bg-[#ebe5ff]";

const LEVEL_OPTION_CLASS: Record<InterestLevel, string> = {
  "very-high": TOP,
  high: TOP,
  medium: NEUTRAL,
  low: NEUTRAL,
  none: "border-red-200 bg-[#fff0f0] text-red-800 hover:bg-red-100",
};

const GROUP_STYLE: Record<InterestGroup, string> = {
  "pursue-now": "border-l-emerald-500 bg-emerald-50",
  "explore-deep": "border-l-sky-500 bg-sky-50",
  consider: "border-l-amber-500 bg-amber-50",
  skip: "border-l-slate-400 bg-slate-50",
};

const GROUP_ICONS: Record<InterestGroup, string> = {
  "pursue-now": "🎯",
  "explore-deep": "🔎",
  consider: "⚖️",
  skip: "⏭️",
};

export const interestsDeck: RankedDeckDef = {
  id: "interests",
  color: "#43089f",
  textColor: "#ffffff",
  routes: {
    home: "/interests",
    sort: "/interests/sort",
    rank: "/interests/rank",
    rating: "/interests/exposure",
    results: "/interests/results",
  },
  cards: occupationalInterestCards,
  // The shared screens treat level ids as strings; the store keeps the precise unions.
  useStore: useOccupationalInterestStore as unknown as RankedDeckStoreHook,

  levels: INTEREST_LEVELS,
  ratedBuckets: TOP_INTEREST_BUCKETS,
  rankEligibleBucket: RANK_ELIGIBLE_INTEREST_BUCKET,
  highlightLevels: ["very-high", "high"] satisfies InterestLevel[],
  negativeLevel: "none" satisfies InterestLevel,
  minPerBucket: MIN_PER_INTEREST_BUCKET,
  levelOptionClass: LEVEL_OPTION_CLASS,
  ratingLevels: EXPOSURE_LEVELS,

  groupsOrdered: INTEREST_GROUPS_ORDERED,
  rankedGroup: "pursue-now" satisfies InterestGroup,
  unratedGroup: "skip" satisfies InterestGroup,
  groupStyle: GROUP_STYLE,
  groupIcons: GROUP_ICONS,
  landingStepIcons: [ListChecks, Trophy, Telescope, BarChart3],

  strings: (t) => {
    const { interestLevels, exposureLevels, exposure, results, ...rest } =
      t.interests;
    const { exposureBadge, ...resultsRest } = results;
    return {
      ...rest,
      levels: interestLevels,
      ratingLevels: exposureLevels,
      rating: exposure,
      results: { ...resultsRest, ratingBadge: exposureBadge },
    };
  },

  groupCards: (state) =>
    groupInterestsByCategory(
      state as OccupationalInterestState,
      occupationalInterestCards,
    ),

  buildInsights: (state, t) => {
    const ins = computeInterestInsights(
      state as OccupationalInterestState,
      occupationalInterestCards,
    );
    const i = t.interests.insights;
    const tips: string[] = [];
    if (ins.experiencedInTopInterest > 0) {
      tips.push(i.tipExperiencedTop(ins.experiencedInTopInterest));
    }
    if (ins.untriedInTopInterest > 0) {
      tips.push(i.tipUntriedTop(ins.untriedInTopInterest));
    }
    if (ins.exploredBackup > 0) tips.push(i.tipBackupDeep(ins.exploredBackup));
    return {
      headline: i.headline(ins.pursueNowCount, ins.exploreDeepCount),
      tips,
    };
  },
};
