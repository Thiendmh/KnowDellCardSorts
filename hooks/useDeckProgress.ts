"use client";

import { useMemo } from "react";
import { careerValueCards } from "@/data/careerValueCards";
import { motivatedSkillCards } from "@/data/motivatedSkillCards";
import { useCardSortStore } from "@/store/useCardSortStore";
import { useMotivatedSkillsStore } from "@/store/useMotivatedSkillsStore";
import { useOccupationalInterestStore } from "@/store/useOccupationalInterestStore";
import { useLeisureActivitiesStore } from "@/store/useLeisureActivitiesStore";
import {
  ENJOYMENT_LEVELS,
  MIN_PER_ENJOYMENT_BUCKET,
} from "@/types/motivatedSkills";
import { interestsDeck } from "@/components/ranked-deck/decks/interests";
import { leisureDeck } from "@/components/ranked-deck/decks/leisure";
import type { RankedDeckDef } from "@/components/ranked-deck/types";
import {
  careerValuesProgress,
  motivatedSkillsProgress,
  rankedDeckProgress,
  type DeckProgress,
  type RankedProgressConfig,
} from "@/lib/deckProgress";

/** Keys match `Deck.id` in `data/decks.ts`. */
export type DeckProgressMap = Record<
  | "career-values"
  | "motivated-skills"
  | "occupational-interest"
  | "leisure-activities",
  DeckProgress
>;

const careerIds = careerValueCards.map((c) => c.id);
const skillIds = motivatedSkillCards.map((c) => c.id);

const rankedConfig = (d: RankedDeckDef): RankedProgressConfig => ({
  cardIds: d.cards.map((c) => c.id),
  levels: d.levels,
  ratedBuckets: d.ratedBuckets,
  minPerBucket: d.minPerBucket,
  routes: d.routes,
});
const interestsCfg = rankedConfig(interestsDeck);
const leisureCfg = rankedConfig(leisureDeck);

/**
 * Progress of all four decks. Before hydration the stores report their initial
 * state, so this renders as "not-started" on the server and updates after.
 */
export function useDeckProgress(): DeckProgressMap {
  const career = useCardSortStore();
  const skills = useMotivatedSkillsStore();
  const interests = useOccupationalInterestStore();
  const leisure = useLeisureActivitiesStore();

  return useMemo(
    () => ({
      "career-values": careerValuesProgress(career, careerIds),
      "motivated-skills": motivatedSkillsProgress(
        skills,
        skillIds,
        ENJOYMENT_LEVELS,
        MIN_PER_ENJOYMENT_BUCKET,
      ),
      "occupational-interest": rankedDeckProgress(interests, interestsCfg),
      "leisure-activities": rankedDeckProgress(leisure, leisureCfg),
    }),
    [career, skills, interests, leisure],
  );
}
