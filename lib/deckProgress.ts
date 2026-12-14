import type { AppState } from "@/types";
import { ALWAYS_LIMIT } from "@/types";
import type { MotivatedSkillsState } from "@/types/motivatedSkills";
import type { RankedDeckState } from "@/types/rankedDeck";
import { isMatrixComplete } from "@/lib/scoring";

export type DeckProgressStatus = "not-started" | "in-progress" | "completed";

export interface DeckProgress {
  status: DeckProgressStatus;
  /** Cards placed in a bucket so far. */
  sorted: number;
  total: number;
  /** Where to send the user: the first unfinished step, or the results. */
  resumeHref: string;
}

function countByBucket(
  cardIds: readonly string[],
  buckets: Record<string, string>,
): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const id of cardIds) {
    const b = buckets[id] ?? "unsorted";
    counts[b] = (counts[b] ?? 0) + 1;
  }
  return counts;
}

export function careerValuesProgress(
  state: Pick<AppState, "cardBuckets" | "rankedTop8" | "choices" | "matrix">,
  cardIds: readonly string[],
): DeckProgress {
  const counts = countByBucket(cardIds, state.cardBuckets);
  const total = cardIds.length;
  const sorted = total - (counts.unsorted ?? 0);
  const base = { sorted, total };

  if (sorted === 0 && state.choices.length === 0) {
    return { ...base, status: "not-started", resumeHref: "/instructions" };
  }
  if (sorted < total || (counts.always ?? 0) !== ALWAYS_LIMIT) {
    return { ...base, status: "in-progress", resumeHref: "/sort" };
  }
  if (state.rankedTop8.length !== ALWAYS_LIMIT) {
    return { ...base, status: "in-progress", resumeHref: "/rank" };
  }
  const complete = isMatrixComplete(
    state.matrix,
    state.rankedTop8,
    state.choices.map((c) => c.id),
  );
  return complete
    ? { ...base, status: "completed", resumeHref: "/results" }
    : { ...base, status: "in-progress", resumeHref: "/choices" };
}

export function motivatedSkillsProgress(
  state: Pick<MotivatedSkillsState, "enjoymentBuckets" | "proficiency">,
  cardIds: readonly string[],
  levels: readonly string[],
  minPerBucket: number,
): DeckProgress {
  const counts = countByBucket(cardIds, state.enjoymentBuckets);
  const total = cardIds.length;
  const sorted = total - (counts.unsorted ?? 0);
  const base = { sorted, total };

  if (sorted === 0) {
    return { ...base, status: "not-started", resumeHref: "/skills" };
  }
  const sortDone =
    sorted === total && levels.every((l) => (counts[l] ?? 0) >= minPerBucket);
  if (!sortDone) {
    return { ...base, status: "in-progress", resumeHref: "/skills/enjoyment" };
  }
  const rated = cardIds.every((id) => state.proficiency[id] !== undefined);
  return rated
    ? { ...base, status: "completed", resumeHref: "/skills/results" }
    : { ...base, status: "in-progress", resumeHref: "/skills/proficiency" };
}

export interface RankedProgressConfig {
  cardIds: readonly string[];
  levels: readonly string[];
  ratedBuckets: readonly string[];
  minPerBucket: number;
  routes: { home: string; sort: string; rank: string; rating: string; results: string };
}

export function rankedDeckProgress(
  state: Pick<RankedDeckState, "buckets" | "rankSize" | "rankedTopN" | "rating">,
  cfg: RankedProgressConfig,
): DeckProgress {
  const counts = countByBucket(cfg.cardIds, state.buckets);
  const total = cfg.cardIds.length;
  const sorted = total - (counts.unsorted ?? 0);
  const base = { sorted, total };

  if (sorted === 0) {
    return { ...base, status: "not-started", resumeHref: cfg.routes.home };
  }
  const sortDone =
    sorted === total &&
    cfg.levels.every((l) => (counts[l] ?? 0) >= cfg.minPerBucket);
  if (!sortDone) {
    return { ...base, status: "in-progress", resumeHref: cfg.routes.sort };
  }
  if (state.rankedTopN.length !== state.rankSize) {
    return { ...base, status: "in-progress", resumeHref: cfg.routes.rank };
  }
  const rated = new Set(cfg.ratedBuckets);
  const ratingDone = cfg.cardIds.every(
    (id) => !rated.has(state.buckets[id]) || state.rating[id] !== undefined,
  );
  return ratingDone
    ? { ...base, status: "completed", resumeHref: cfg.routes.results }
    : { ...base, status: "in-progress", resumeHref: cfg.routes.rating };
}
