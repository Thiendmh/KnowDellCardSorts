import { describe, expect, it } from "vitest";
import { buildRankedDeckClipboardText } from "@/lib/rankedDeckClipboard";
import { makeCards } from "./helpers";

describe("buildRankedDeckClipboardText", () => {
  const [a, b, c] = makeCards(["a", "b", "c"]);
  const base = {
    header: "My interests",
    groupsOrdered: ["top", "maybe", "skip"],
    grouped: { top: [b, a], maybe: [c], skip: [] },
    rating: { a: "tried", b: "tried", c: "never" },
    groupIcons: { top: "🎯", maybe: "⚖️", skip: "⏭️" },
    groupLabels: { top: "Pursue now", maybe: "Consider", skip: "Skip" },
    ratingLabels: { tried: "Tried it", never: "Never" },
    rankedGroup: "top",
    unratedGroup: "skip",
  };

  it("numbers the ranked group, bullets the rest, and appends rating labels", () => {
    expect(buildRankedDeckClipboardText({ ...base, lang: "en" })).toBe(
      [
        "My interests",
        "============",
        "",
        "🎯 PURSUE NOW (2)",
        "  1. EN b (Tried it)",
        "  2. EN a (Tried it)",
        "",
        "⚖️ CONSIDER (1)",
        "  · EN c (Never)",
        "",
        "⏭️ SKIP (0)",
      ].join("\n"),
    );
  });

  it("uses Vietnamese card titles and hides ratings in the unrated group", () => {
    const text = buildRankedDeckClipboardText({
      ...base,
      lang: "vi",
      grouped: { top: [], maybe: [], skip: [c] },
    });
    expect(text).toContain("  · VI c\n".trimEnd());
    expect(text).not.toContain("(Never)");
  });
});
