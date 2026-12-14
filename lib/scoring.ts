import type { Choice, ChoiceStats, Matrix } from "@/types";

export function computeChoiceStats(
  matrix: Matrix,
  choiceId: string,
  rankedTop8: string[],
): ChoiceStats {
  let totalScore = 0;
  let unknownCount = 0;
  let supportCount = 0;
  let conflictCount = 0;

  for (const cardId of rankedTop8) {
    const v = matrix[cardId]?.[choiceId];
    if (v === "unknown") {
      unknownCount++;
    } else if (typeof v === "number") {
      totalScore += v;
      if (v === 3 || v === 2) supportCount++;
      if (v === -1) conflictCount++;
    }
  }
  return { totalScore, unknownCount, supportCount, conflictCount };
}

export function isMatrixComplete(
  matrix: Matrix,
  rankedTop8: string[],
  choiceIds: string[],
): boolean {
  if (rankedTop8.length !== 8) return false;
  if (choiceIds.length < 2) return false;
  for (const cardId of rankedTop8) {
    for (const choiceId of choiceIds) {
      if (matrix[cardId]?.[choiceId] === undefined) return false;
    }
  }
  return true;
}

/** Highest support value a single card can give a choice. */
export const MAX_SUPPORT = 3;

export interface RankedChoice {
  choice: Choice;
  stats: ChoiceStats;
  /** Shares the best score and the fewest conflicts at that score. */
  isLeader: boolean;
}

/**
 * Orders choices by total score, then fewer conflicts, then fewer unknowns.
 * Choices equal on score and conflicts are all leaders — the tool does not
 * pretend to break a tie it has no basis for.
 */
export function rankChoices(
  matrix: Matrix,
  choices: Choice[],
  rankedTop8: string[],
): { rows: RankedChoice[]; maxScore: number } {
  const rows = choices
    .map((choice) => ({
      choice,
      stats: computeChoiceStats(matrix, choice.id, rankedTop8),
    }))
    .sort(
      (a, b) =>
        b.stats.totalScore - a.stats.totalScore ||
        a.stats.conflictCount - b.stats.conflictCount ||
        a.stats.unknownCount - b.stats.unknownCount,
    );
  const top = rows[0]?.stats;
  return {
    rows: rows.map((r) => ({
      ...r,
      isLeader:
        !!top &&
        r.stats.totalScore === top.totalScore &&
        r.stats.conflictCount === top.conflictCount,
    })),
    maxScore: rankedTop8.length * MAX_SUPPORT,
  };
}
