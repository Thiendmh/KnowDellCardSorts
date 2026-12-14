import { Activity, BarChart3, ListChecks, Trophy } from "lucide-react";
import { leisureActivityCards } from "@/data/leisureActivityCards";
import { useLeisureActivitiesStore } from "@/store/useLeisureActivitiesStore";
import type { RankedDeckStoreHook } from "@/store/createRankedDeckStore";
import {
  FREQUENCY_LEVELS,
  LEISURE_ACTIVITY_LEVELS,
  LEISURE_GROUPS_ORDERED,
  MIN_PER_LEISURE_BUCKET,
  RANK_ELIGIBLE_BUCKET,
  TOP_LEISURE_BUCKETS,
  type LeisureActivitiesState,
  type LeisureActivityLevel,
  type LeisureGroup,
} from "@/types/leisureActivities";
import { groupLeisureActivities } from "@/lib/leisureActivitiesScoring";
import { computeLeisureInsights } from "@/lib/leisureActivitiesInsights";
import type { RankedDeckDef } from "../types";

const NEUTRAL = "border-clay-oat bg-white text-clay-black hover:bg-clay-oat-light";
const TOP = "border-[#fc7981]/50 bg-[#fff0f2] text-[#c0272d] hover:bg-[#ffd7d9]";

const LEVEL_OPTION_CLASS: Record<LeisureActivityLevel, string> = {
  "do-often": TOP,
  "want-more": TOP,
  "used-to": NEUTRAL,
  "never-tried": NEUTRAL,
  "not-interested": "border-red-200 bg-[#fff0f0] text-red-800 hover:bg-red-100",
};

const GROUP_STYLE: Record<LeisureGroup, string> = {
  priority: "border-l-emerald-500 bg-emerald-50",
  "keep-active": "border-l-sky-500 bg-sky-50",
  develop: "border-l-purple-500 bg-purple-50",
  release: "border-l-slate-400 bg-slate-50",
};

const GROUP_ICONS: Record<LeisureGroup, string> = {
  priority: "🏆",
  "keep-active": "🔄",
  develop: "🌱",
  release: "⬜",
};

export const leisureDeck: RankedDeckDef = {
  id: "leisure",
  color: "#fc7981",
  textColor: "#ffffff",
  routes: {
    home: "/leisure",
    sort: "/leisure/sort",
    rank: "/leisure/rank",
    rating: "/leisure/frequency",
    results: "/leisure/results",
  },
  cards: leisureActivityCards,
  // The shared screens treat level ids as strings; the store keeps the precise unions.
  useStore: useLeisureActivitiesStore as unknown as RankedDeckStoreHook,

  levels: LEISURE_ACTIVITY_LEVELS,
  ratedBuckets: TOP_LEISURE_BUCKETS,
  rankEligibleBucket: RANK_ELIGIBLE_BUCKET,
  highlightLevels: ["do-often", "want-more"] satisfies LeisureActivityLevel[],
  negativeLevel: "not-interested" satisfies LeisureActivityLevel,
  minPerBucket: MIN_PER_LEISURE_BUCKET,
  levelOptionClass: LEVEL_OPTION_CLASS,
  ratingLevels: FREQUENCY_LEVELS,

  groupsOrdered: LEISURE_GROUPS_ORDERED,
  rankedGroup: "priority" satisfies LeisureGroup,
  unratedGroup: "release" satisfies LeisureGroup,
  groupStyle: GROUP_STYLE,
  groupIcons: GROUP_ICONS,
  landingStepIcons: [ListChecks, Trophy, Activity, BarChart3],

  strings: (t) => {
    const { activityLevels, frequencyLevels, frequency, results, ...rest } =
      t.leisure;
    const { frequencyBadge, ...resultsRest } = results;
    return {
      ...rest,
      levels: activityLevels,
      ratingLevels: frequencyLevels,
      rating: frequency,
      results: { ...resultsRest, ratingBadge: frequencyBadge },
    };
  },

  groupCards: (state) =>
    groupLeisureActivities(state as LeisureActivitiesState, leisureActivityCards),

  buildInsights: (state, t) => {
    const ins = computeLeisureInsights(
      state as LeisureActivitiesState,
      leisureActivityCards,
    );
    const i = t.leisure.insights;
    const tips: string[] = [];
    if (ins.activeInTopBuckets > 0) tips.push(i.tipActiveTop(ins.activeInTopBuckets));
    if (ins.untriedHighInterest > 0) {
      tips.push(i.tipUntriedHighInterest(ins.untriedHighInterest));
    }
    return {
      headline: i.headline(ins.priorityCount, ins.keepActiveCount),
      tips,
    };
  },
};
