"use client";

import { create, type Mutate, type StoreApi, type UseBoundStore } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import {
  DEFAULT_RANK_SIZE,
  type DeckBucket,
  type RankSize,
  type RankedDeckState,
} from "@/types/rankedDeck";

export interface SortValidationError<L extends string> {
  code: "UNSORTED_REMAINING" | "BUCKET_UNDERFILLED";
  bucket?: L;
  need?: number;
  unsortedCount?: number;
}

export interface RankValidationError {
  code: "RANK_INCOMPLETE";
  need?: number;
}

export interface RankedDeckActions<L extends string, R extends string> {
  assign: (cardId: string, bucket: DeckBucket<L>) => void;
  setRankSize: (n: RankSize) => void;
  setRankedTopN: (ids: string[]) => void;
  setRating: (cardId: string, level: R) => void;
  setStep: (step: RankedDeckState["currentStep"]) => void;
  canContinueFromSort: () =>
    | { ok: true }
    | { ok: false; error: SortValidationError<L> };
  canContinueFromRank: () =>
    | { ok: true }
    | { ok: false; error: RankValidationError };
  isRatingComplete: () => boolean;
  resetAll: () => void;
}

export type RankedDeckStore<
  L extends string = string,
  R extends string = string,
> = RankedDeckState<L, R> & RankedDeckActions<L, R>;

export type RankedDeckStoreHook<
  L extends string = string,
  R extends string = string,
> = UseBoundStore<
  Mutate<StoreApi<RankedDeckStore<L, R>>, [["zustand/persist", unknown]]>
>;

export interface RankedDeckStoreConfig<L extends string> {
  /** localStorage key. Unchanged from v1 so existing sessions are migrated in place. */
  storageKey: string;
  cardIds: readonly string[];
  levels: readonly L[];
  /** Buckets whose cards need a rating before results. */
  ratedBuckets: readonly L[];
  /** Only cards in this bucket can be ranked. */
  rankEligibleBucket: L;
  minPerBucket: number;
  /** Field names used by persisted v1 state. */
  legacyKeys: { buckets: string; rating: string };
}

export const RANKED_DECK_STORE_VERSION = 2;

/**
 * v1 persisted per-deck field names (`interestBuckets`/`exposure`,
 * `activityBuckets`/`frequency`); v2 uses `buckets`/`rating` for every deck.
 */
export function migrateRankedDeckState(
  persisted: unknown,
  version: number,
  legacyKeys: RankedDeckStoreConfig<string>["legacyKeys"],
): unknown {
  if (!persisted || typeof persisted !== "object") return persisted;
  if (version >= RANKED_DECK_STORE_VERSION) return persisted;

  const {
    [legacyKeys.buckets]: legacyBuckets,
    [legacyKeys.rating]: legacyRating,
    ...rest
  } = persisted as Record<string, unknown>;

  return {
    ...rest,
    ...(legacyBuckets !== undefined ? { buckets: legacyBuckets } : {}),
    ...(legacyRating !== undefined ? { rating: legacyRating } : {}),
  };
}

export function createRankedDeckStore<L extends string, R extends string>(
  config: RankedDeckStoreConfig<L>,
): RankedDeckStoreHook<L, R> {
  const {
    storageKey,
    cardIds,
    levels,
    ratedBuckets,
    rankEligibleBucket,
    minPerBucket,
    legacyKeys,
  } = config;

  function initialState(): RankedDeckState<L, R> {
    const buckets: Record<string, DeckBucket<L>> = {};
    for (const id of cardIds) buckets[id] = "unsorted";
    return {
      buckets,
      rankSize: DEFAULT_RANK_SIZE,
      rankedTopN: [],
      rating: {},
      currentStep: 1,
      lastUpdatedAt: Date.now(),
    };
  }

  return create<RankedDeckStore<L, R>>()(
    persist(
      (set, get) => ({
        ...initialState(),

        assign: (cardId, bucket) => {
          set((s) => {
            // A card that leaves the rank-eligible bucket drops out of the ranking.
            const stillEligible =
              bucket === rankEligibleBucket || !s.rankedTopN.includes(cardId);
            return {
              buckets: { ...s.buckets, [cardId]: bucket },
              rankedTopN: stillEligible
                ? s.rankedTopN
                : s.rankedTopN.filter((id) => id !== cardId),
              lastUpdatedAt: Date.now(),
            };
          });
        },

        setRankSize: (n) => {
          set((s) => ({
            rankSize: n,
            rankedTopN: s.rankedTopN.slice(0, n),
            lastUpdatedAt: Date.now(),
          }));
        },

        setRankedTopN: (ids) => {
          set({ rankedTopN: ids, lastUpdatedAt: Date.now() });
        },

        setRating: (cardId, level) => {
          set((s) => ({
            rating: { ...s.rating, [cardId]: level },
            lastUpdatedAt: Date.now(),
          }));
        },

        setStep: (step) => set({ currentStep: step, lastUpdatedAt: Date.now() }),

        canContinueFromSort: () => {
          const { buckets } = get();
          const counts: Record<string, number> = { unsorted: 0 };
          for (const l of levels) counts[l] = 0;
          for (const id of cardIds) {
            const b = buckets[id] ?? "unsorted";
            counts[b] = (counts[b] ?? 0) + 1;
          }
          if (counts.unsorted > 0) {
            return {
              ok: false,
              error: {
                code: "UNSORTED_REMAINING",
                unsortedCount: counts.unsorted,
              },
            };
          }
          const underfilled = levels.find((b) => counts[b] < minPerBucket);
          if (underfilled) {
            return {
              ok: false,
              error: {
                code: "BUCKET_UNDERFILLED",
                bucket: underfilled,
                need: minPerBucket - counts[underfilled],
              },
            };
          }
          return { ok: true };
        },

        canContinueFromRank: () => {
          const s = get();
          if (s.rankedTopN.length !== s.rankSize) {
            return {
              ok: false,
              error: {
                code: "RANK_INCOMPLETE",
                need: s.rankSize - s.rankedTopN.length,
              },
            };
          }
          return { ok: true };
        },

        isRatingComplete: () => {
          const s = get();
          const rated = new Set<string>(ratedBuckets);
          return cardIds.every(
            (id) => !rated.has(s.buckets[id]) || s.rating[id] !== undefined,
          );
        },

        resetAll: () => {
          set({ ...initialState() });
          if (typeof window !== "undefined") {
            try {
              window.localStorage.removeItem(storageKey);
            } catch {
              // ignore
            }
          }
        },
      }),
      {
        name: storageKey,
        storage: createJSONStorage(() => localStorage),
        partialize: (s) => ({
          buckets: s.buckets,
          rankSize: s.rankSize,
          rankedTopN: s.rankedTopN,
          rating: s.rating,
          currentStep: s.currentStep,
          lastUpdatedAt: s.lastUpdatedAt,
        }),
        version: RANKED_DECK_STORE_VERSION,
        migrate: (persisted, version) =>
          migrateRankedDeckState(persisted, version, legacyKeys) as RankedDeckStore<L, R>,
      },
    ),
  );
}
