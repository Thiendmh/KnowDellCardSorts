import { describe, expect, it } from "vitest";
import {
  careerValuesProgress,
  motivatedSkillsProgress,
  rankedDeckProgress,
  type RankedProgressConfig,
} from "@/lib/deckProgress";
import type { Matrix } from "@/types";

const ids = (n: number) => Array.from({ length: n }, (_, i) => `c${i}`);

describe("careerValuesProgress", () => {
  const cardIds = ids(10);
  const sortedBuckets = Object.fromEntries(
    cardIds.map((id, i) => [id, i < 8 ? "always" : "often"]),
  ) as Record<string, "always" | "often">;
  const top8 = cardIds.slice(0, 8);
  const choices = [
    { id: "x", label: "X" },
    { id: "y", label: "Y" },
  ];
  const fullMatrix = Object.fromEntries(
    top8.map((id) => [id, { x: 3, y: 1 }]),
  ) as Matrix;
  const empty = { cardBuckets: {}, rankedTop8: [], choices: [], matrix: {} };

  it("walks through every step in order", () => {
    expect(careerValuesProgress(empty, cardIds)).toMatchObject({
      status: "not-started",
      sorted: 0,
      total: 10,
      resumeHref: "/instructions",
    });
    expect(
      careerValuesProgress({ ...empty, cardBuckets: { c0: "always" } }, cardIds),
    ).toMatchObject({ status: "in-progress", sorted: 1, resumeHref: "/sort" });
    expect(
      careerValuesProgress({ ...empty, cardBuckets: sortedBuckets }, cardIds),
    ).toMatchObject({ status: "in-progress", sorted: 10, resumeHref: "/rank" });
    expect(
      careerValuesProgress(
        { ...empty, cardBuckets: sortedBuckets, rankedTop8: top8, choices },
        cardIds,
      ),
    ).toMatchObject({ status: "in-progress", resumeHref: "/choices" });
    expect(
      careerValuesProgress(
        { cardBuckets: sortedBuckets, rankedTop8: top8, choices, matrix: fullMatrix },
        cardIds,
      ),
    ).toMatchObject({ status: "completed", resumeHref: "/results" });
  });

  it("stays on sort when everything is sorted but Always is not exactly 8", () => {
    const seven = { ...sortedBuckets, c7: "often" as const };
    expect(
      careerValuesProgress({ ...empty, cardBuckets: seven }, cardIds).resumeHref,
    ).toBe("/sort");
  });
});

describe("motivatedSkillsProgress", () => {
  const cardIds = ids(6);
  const levels = ["love", "hate"];
  const run = (enjoymentBuckets: Record<string, string>, proficiency = {}) =>
    motivatedSkillsProgress(
      { enjoymentBuckets, proficiency } as never,
      cardIds,
      levels,
      3,
    );
  const balanced = Object.fromEntries(
    cardIds.map((id, i) => [id, i < 3 ? "love" : "hate"]),
  );

  it("requires every bucket to reach the minimum before leaving sort", () => {
    expect(run({}).status).toBe("not-started");
    const lopsided = Object.fromEntries(cardIds.map((id) => [id, "love"]));
    expect(run(lopsided).resumeHref).toBe("/skills/enjoyment");
    expect(run(balanced).resumeHref).toBe("/skills/proficiency");
  });

  it("is completed once every card has a proficiency", () => {
    const proficiency = Object.fromEntries(cardIds.map((id) => [id, "expert"]));
    expect(run(balanced, proficiency)).toMatchObject({
      status: "completed",
      resumeHref: "/skills/results",
    });
  });
});

describe("rankedDeckProgress", () => {
  const cfg: RankedProgressConfig = {
    cardIds: ids(6),
    levels: ["top", "low"],
    ratedBuckets: ["top"],
    minPerBucket: 3,
    routes: { home: "/d", sort: "/d/sort", rank: "/d/rank", rating: "/d/rate", results: "/d/results" },
  };
  const buckets = Object.fromEntries(
    cfg.cardIds.map((id, i) => [id, i < 3 ? "top" : "low"]),
  );
  const base = { buckets: {}, rankSize: 3 as const, rankedTopN: [], rating: {} };

  it("resumes at the first unfinished step", () => {
    expect(rankedDeckProgress(base, cfg).resumeHref).toBe("/d");
    expect(rankedDeckProgress({ ...base, buckets: { c0: "top" } }, cfg).resumeHref).toBe("/d/sort");
    expect(rankedDeckProgress({ ...base, buckets }, cfg).resumeHref).toBe("/d/rank");
    const ranked = { ...base, buckets, rankedTopN: ["c0", "c1", "c2"] };
    expect(rankedDeckProgress(ranked, cfg).resumeHref).toBe("/d/rate");
    expect(
      rankedDeckProgress({ ...ranked, rating: { c0: "a", c1: "a", c2: "a" } }, cfg),
    ).toMatchObject({ status: "completed", resumeHref: "/d/results", sorted: 6, total: 6 });
  });
});
