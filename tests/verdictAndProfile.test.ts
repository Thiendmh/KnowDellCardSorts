import { describe, expect, it } from "vitest";
import { rankChoices } from "@/lib/scoring";
import { buildProfileText } from "@/lib/profile";
import type { Choice, Matrix, SupportValue } from "@/types";

const top8 = ["a", "b", "c", "d", "e", "f", "g", "h"];
const choices: Choice[] = [
  { id: "x", label: "X" },
  { id: "y", label: "Y" },
  { id: "z", label: "Z" },
];
const matrixOf = (cols: Record<string, SupportValue[]>): Matrix =>
  Object.fromEntries(
    top8.map((id, i) => [
      id,
      Object.fromEntries(Object.entries(cols).map(([c, vals]) => [c, vals[i]])),
    ]),
  );

describe("rankChoices", () => {
  it("orders by score and reports the maximum possible score", () => {
    const { rows, maxScore } = rankChoices(
      matrixOf({
        x: [1, 1, 1, 1, 1, 1, 1, 1],
        y: [3, 3, 3, 3, 2, 2, 1, -1],
        z: [3, 3, 2, 2, 1, 1, "unknown", "unknown"],
      }),
      choices,
      top8,
    );
    expect(maxScore).toBe(24);
    expect(rows.map((r) => [r.choice.id, r.stats.totalScore, r.isLeader])).toEqual([
      ["y", 16, true],
      ["z", 12, false],
      ["x", 8, false],
    ]);
  });

  it("breaks a score tie on fewer conflicts", () => {
    const { rows } = rankChoices(
      matrixOf({
        x: [3, 3, 3, 3, 3, -1, -1, -1], // 12, 3 conflicts
        y: [2, 2, 2, 2, 1, 1, 1, 1], // 12, 0 conflicts
      }),
      choices.slice(0, 2),
      top8,
    );
    expect(rows.map((r) => [r.choice.id, r.isLeader])).toEqual([
      ["y", true],
      ["x", false],
    ]);
  });

  it("reports a genuine tie as several leaders", () => {
    const same: SupportValue[] = [2, 2, 2, 2, 2, 2, 2, 2];
    const { rows } = rankChoices(matrixOf({ x: same, y: same }), choices.slice(0, 2), top8);
    expect(rows.every((r) => r.isLeader)).toBe(true);
  });

  it("handles no choices", () => {
    expect(rankChoices({}, [], top8)).toEqual({ rows: [], maxScore: 24 });
  });
});

describe("buildProfileText", () => {
  it("numbers ranked lists, bullets the rest, and skips empty lists", () => {
    expect(
      buildProfileText("PROFILE", [
        {
          title: "Core values",
          lists: [{ numbered: true, items: ["Balance", "Growth"] }],
        },
        {
          title: "Skills",
          lists: [
            { items: ["Writing"] },
            { title: "Burnout risk", items: [] },
            { title: "Want to develop", items: ["Coaching"] },
          ],
        },
      ]),
    ).toBe(
      [
        "PROFILE",
        "=======",
        "",
        "CORE VALUES",
        "  1. Balance",
        "  2. Growth",
        "",
        "SKILLS",
        "  · Writing",
        "Want to develop:",
        "  · Coaching",
      ].join("\n"),
    );
  });
});
