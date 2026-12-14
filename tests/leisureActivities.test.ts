import { describe, expect, it } from "vitest";
import {
  classifyLeisureActivity,
  groupLeisureActivities,
} from "@/lib/leisureActivitiesScoring";
import { computeLeisureInsights } from "@/lib/leisureActivitiesInsights";
import { leisureState, makeCards } from "./helpers";

describe("classifyLeisureActivity", () => {
  it("ranked cards are always priority", () => {
    expect(classifyLeisureActivity("do-often", undefined, true)).toBe("priority");
  });
  it("not-interested → release, never-tried → develop", () => {
    expect(classifyLeisureActivity("not-interested", "active", false)).toBe("release");
    expect(classifyLeisureActivity("never-tried", undefined, false)).toBe("develop");
  });
  it("splits the top buckets on frequency", () => {
    expect(classifyLeisureActivity("want-more", "active", false)).toBe("keep-active");
    expect(classifyLeisureActivity("used-to", "occasional", false)).toBe("keep-active");
    expect(classifyLeisureActivity("do-often", "not-active", false)).toBe("develop");
    expect(classifyLeisureActivity("do-often", undefined, false)).toBe("develop");
  });
});

const cards = makeCards(["a", "b", "c", "d", "e", "f", "g"]);
const state = leisureState({
  buckets: {
    a: "do-often",
    b: "want-more",
    c: "do-often",
    d: "used-to",
    e: "never-tried",
    f: "not-interested",
    g: "unsorted",
  },
  rating: { a: "active", b: "active", c: "not-active", d: "occasional" },
  ranked: ["a"],
});

describe("groupLeisureActivities", () => {
  it("groups by rank, bucket and frequency", () => {
    const g = groupLeisureActivities(state, cards);
    expect(g.priority.map((c) => c.id)).toEqual(["a"]);
    expect(g["keep-active"].map((c) => c.id)).toEqual(["b", "d"]);
    expect(g.develop.map((c) => c.id)).toEqual(["c", "e"]);
    expect(g.release.map((c) => c.id)).toEqual(["f"]);
  });
});

describe("computeLeisureInsights", () => {
  it("counts groups and tip signals", () => {
    expect(computeLeisureInsights(state, cards)).toEqual({
      priorityCount: 1,
      keepActiveCount: 2,
      developCount: 2,
      releaseCount: 1,
      activeInTopBuckets: 1,
      untriedHighInterest: 2,
    });
  });
});
