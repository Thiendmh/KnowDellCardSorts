import { describe, expect, it } from "vitest";
import { classifySkill, groupSkillsByCategory } from "@/lib/motivatedSkillsScoring";
import type { MotivatedSkillsState } from "@/types/motivatedSkills";
import { makeCards } from "./helpers";

describe("classifySkill", () => {
  it.each([
    ["like", "expert", "neutral"],
    ["like", "learning", "neutral"],
    ["love", "expert", "motivated"],
    ["like-a-lot", "competent", "motivated"],
    ["love", "learning", "developmental"],
    ["dislike", "expert", "burnout"],
    ["hate", "competent", "burnout"],
    ["hate", "learning", "irrelevant"],
  ] as const)("%s + %s → %s", (enjoyment, proficiency, group) => {
    expect(classifySkill(enjoyment, proficiency)).toBe(group);
  });
});

describe("groupSkillsByCategory", () => {
  it("skips unsorted / unrated cards and keeps deck order inside a group", () => {
    const cards = makeCards(["a", "b", "c", "d"]);
    const state = {
      enjoymentBuckets: { a: "love", b: "love", c: "unsorted", d: "hate" },
      proficiency: { b: "expert", a: "competent" },
    } as unknown as MotivatedSkillsState;
    const g = groupSkillsByCategory(state, cards);
    expect(g.motivated.map((c) => c.id)).toEqual(["a", "b"]);
    expect(g.irrelevant).toEqual([]);
    expect(g.burnout).toEqual([]);
  });
});
