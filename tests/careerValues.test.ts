import { describe, expect, it } from "vitest";
import { computeChoiceStats, isMatrixComplete } from "@/lib/scoring";
import type { Matrix } from "@/types";

const top8 = ["a", "b", "c", "d", "e", "f", "g", "h"];

describe("computeChoiceStats", () => {
  it("sums numeric support and excludes 'unknown' from the total", () => {
    const matrix: Matrix = {
      a: { x: 3 },
      b: { x: 2 },
      c: { x: 1 },
      d: { x: -1 },
      e: { x: "unknown" },
    };
    expect(computeChoiceStats(matrix, "x", top8)).toEqual({
      totalScore: 5,
      unknownCount: 1,
      supportCount: 2,
      conflictCount: 1,
    });
  });

  it("ignores cards outside the ranked list and other choices", () => {
    const matrix: Matrix = { a: { x: 3, y: -1 }, zzz: { x: 3 } };
    expect(computeChoiceStats(matrix, "x", ["a"]).totalScore).toBe(3);
  });
});

describe("isMatrixComplete", () => {
  const full: Matrix = Object.fromEntries(
    top8.map((id) => [id, { x: 1, y: "unknown" }]),
  ) as Matrix;

  it("is true when every top-8 card has a value for every choice", () => {
    expect(isMatrixComplete(full, top8, ["x", "y"])).toBe(true);
  });
  it("requires exactly 8 ranked cards", () => {
    expect(isMatrixComplete(full, top8.slice(0, 7), ["x", "y"])).toBe(false);
  });
  it("requires at least 2 choices", () => {
    expect(isMatrixComplete(full, top8, ["x"])).toBe(false);
  });
  it("is false when any cell is missing", () => {
    const partial: Matrix = { ...full, h: { x: 1 } };
    expect(isMatrixComplete(partial, top8, ["x", "y"])).toBe(false);
  });
});
