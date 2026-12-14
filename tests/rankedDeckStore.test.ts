import { beforeEach, describe, expect, it } from "vitest";
import { useOccupationalInterestStore as store } from "@/store/useOccupationalInterestStore";
import { useLeisureActivitiesStore } from "@/store/useLeisureActivitiesStore";
import { migrateRankedDeckState } from "@/store/createRankedDeckStore";
import { occupationalInterestCards as cards } from "@/data/occupationalInterestCards";
import { INTEREST_LEVELS } from "@/types/occupationalInterest";

const KEY = "occupational-interest-v1";
const ids = cards.map((c) => c.id);

beforeEach(() => {
  store.getState().resetAll();
});

describe("ranked deck store (occupational interests)", () => {
  it("starts with every card unsorted", () => {
    const { buckets } = store.getState();
    expect(Object.keys(buckets)).toHaveLength(cards.length);
    expect(new Set(Object.values(buckets))).toEqual(new Set(["unsorted"]));
  });

  it("drops a card from the ranking when it leaves the rank-eligible bucket", () => {
    const s = store.getState();
    s.assign(ids[0], "very-high");
    s.assign(ids[1], "very-high");
    s.setRankedTopN([ids[0], ids[1]]);

    store.getState().assign(ids[0], "high");
    expect(store.getState().rankedTopN).toEqual([ids[1]]);

    // Re-assigning to the same eligible bucket keeps it ranked.
    store.getState().assign(ids[1], "very-high");
    expect(store.getState().rankedTopN).toEqual([ids[1]]);
  });

  it("truncates the ranking when the rank size shrinks", () => {
    store.getState().setRankedTopN(ids.slice(0, 5));
    store.getState().setRankSize(3);
    expect(store.getState().rankedTopN).toEqual(ids.slice(0, 3));
  });

  it("validates the sort step: unsorted first, then under-filled buckets", () => {
    expect(store.getState().canContinueFromSort()).toEqual({
      ok: false,
      error: { code: "UNSORTED_REMAINING", unsortedCount: cards.length },
    });

    for (const id of ids) store.getState().assign(id, "high");
    expect(store.getState().canContinueFromSort()).toEqual({
      ok: false,
      error: { code: "BUCKET_UNDERFILLED", bucket: "very-high", need: 3 },
    });

    ids.forEach((id, i) =>
      store.getState().assign(id, INTEREST_LEVELS[i % INTEREST_LEVELS.length]),
    );
    expect(store.getState().canContinueFromSort()).toEqual({ ok: true });
  });

  it("validates the rank step against the chosen size", () => {
    store.getState().setRankSize(3);
    store.getState().setRankedTopN(ids.slice(0, 2));
    expect(store.getState().canContinueFromRank()).toEqual({
      ok: false,
      error: { code: "RANK_INCOMPLETE", need: 1 },
    });
    store.getState().setRankedTopN(ids.slice(0, 3));
    expect(store.getState().canContinueFromRank()).toEqual({ ok: true });
  });

  it("requires a rating only for cards in the top buckets", () => {
    for (const id of ids) store.getState().assign(id, "low");
    expect(store.getState().isRatingComplete()).toBe(true);

    store.getState().assign(ids[0], "medium");
    expect(store.getState().isRatingComplete()).toBe(false);

    store.getState().setRating(ids[0], "explored");
    expect(store.getState().isRatingComplete()).toBe(true);
  });

  it("persists under the original key with the v2 field names", () => {
    store.getState().assign(ids[0], "high");
    const saved = JSON.parse(localStorage.getItem(KEY)!);
    expect(saved.version).toBe(2);
    expect(saved.state.buckets[ids[0]]).toBe("high");
    expect(saved.state).not.toHaveProperty("interestBuckets");
  });

  it("resetAll resets only its own deck", () => {
    useLeisureActivitiesStore.getState().setRankSize(8);
    store.getState().assign(ids[0], "high");
    store.getState().setRankSize(3);

    store.getState().resetAll();

    expect(store.getState().buckets[ids[0]]).toBe("unsorted");
    expect(store.getState().rankSize).toBe(5);
    expect(useLeisureActivitiesStore.getState().rankSize).toBe(8);
    expect(localStorage.getItem("leisure-activities-v1")).not.toBeNull();
  });
});

describe("v1 → v2 migration", () => {
  const legacy = { buckets: "interestBuckets", rating: "exposure" };

  it("renames the per-deck fields and keeps everything else", () => {
    expect(
      migrateRankedDeckState(
        {
          interestBuckets: { a: "high" },
          exposure: { a: "explored" },
          rankSize: 3,
          rankedTopN: ["a"],
        },
        1,
        legacy,
      ),
    ).toEqual({
      buckets: { a: "high" },
      rating: { a: "explored" },
      rankSize: 3,
      rankedTopN: ["a"],
    });
  });

  it("leaves current-version state untouched", () => {
    const v2 = { buckets: { a: "high" }, rating: {} };
    expect(migrateRankedDeckState(v2, 2, legacy)).toBe(v2);
  });

  it("restores a session saved by the previous release", async () => {
    localStorage.setItem(
      KEY,
      JSON.stringify({
        version: 1,
        state: {
          interestBuckets: { [ids[0]]: "very-high", [ids[1]]: "low" },
          exposure: { [ids[0]]: "experienced" },
          rankSize: 3,
          rankedTopN: [ids[0]],
          currentStep: 4,
          lastUpdatedAt: 1,
        },
      }),
    );
    await store.persist.rehydrate();
    const s = store.getState();
    expect(s.buckets[ids[0]]).toBe("very-high");
    expect(s.buckets[ids[1]]).toBe("low");
    expect(s.rating[ids[0]]).toBe("experienced");
    expect(s.rankedTopN).toEqual([ids[0]]);
    expect(s.currentStep).toBe(4);
  });
});
