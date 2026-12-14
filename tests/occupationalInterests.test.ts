import { describe, expect, it } from "vitest";
import {
  classifyInterest,
  groupInterestsByCategory,
} from "@/lib/occupationalInterestScoring";
import { computeInterestInsights } from "@/lib/occupationalInterestInsights";
import { interestState, makeCards } from "./helpers";

describe("classifyInterest", () => {
  it("ranked cards are always pursue-now", () => {
    expect(classifyInterest("very-high", undefined, true)).toBe("pursue-now");
  });
  it("low / none interest is skip regardless of exposure", () => {
    expect(classifyInterest("low", "experienced", false)).toBe("skip");
    expect(classifyInterest("none", undefined, false)).toBe("skip");
  });
  it("splits the top buckets on exposure", () => {
    expect(classifyInterest("high", "experienced", false)).toBe("explore-deep");
    expect(classifyInterest("medium", "explored", false)).toBe("explore-deep");
    expect(classifyInterest("very-high", "none", false)).toBe("consider");
    expect(classifyInterest("high", undefined, false)).toBe("consider");
  });
});

const cards = makeCards(["a", "b", "c", "d", "e", "f", "g"]);
const state = interestState({
  buckets: {
    a: "very-high",
    g: "very-high",
    b: "high",
    c: "high",
    d: "medium",
    e: "low",
    f: "unsorted",
  },
  rating: { a: "experienced", g: "explored", b: "experienced", c: "none", d: "explored" },
  ranked: ["g", "a"],
});

describe("groupInterestsByCategory", () => {
  const g = groupInterestsByCategory(state, cards);
  it("orders pursue-now by rank, other groups by deck order", () => {
    expect(g["pursue-now"].map((c) => c.id)).toEqual(["g", "a"]);
    expect(g["explore-deep"].map((c) => c.id)).toEqual(["b", "d"]);
    expect(g.consider.map((c) => c.id)).toEqual(["c"]);
    expect(g.skip.map((c) => c.id)).toEqual(["e"]);
  });
  it("leaves unsorted cards out entirely", () => {
    expect(Object.values(g).flat().some((c) => c.id === "f")).toBe(false);
  });
});

describe("computeInterestInsights", () => {
  it("counts groups and the three tip signals", () => {
    expect(computeInterestInsights(state, cards)).toEqual({
      pursueNowCount: 2,
      exploreDeepCount: 2,
      considerCount: 1,
      skipCount: 1,
      experiencedInTopInterest: 1,
      untriedInTopInterest: 1,
      exploredBackup: 1,
    });
  });
});
