import type { Card, Language } from "@/types";

export interface RankedClipboardInput {
  header: string;
  lang: Language;
  groupsOrdered: readonly string[];
  grouped: Record<string, Card[]>;
  rating: Record<string, string>;
  groupIcons: Record<string, string>;
  groupLabels: Record<string, string>;
  ratingLabels: Record<string, string>;
  /** Group whose cards are numbered by rank. */
  rankedGroup: string;
  /** Group whose cards never show a rating suffix. */
  unratedGroup: string;
}

export function buildRankedDeckClipboardText(i: RankedClipboardInput): string {
  const lines: string[] = [i.header, "=".repeat(i.header.length), ""];

  for (const g of i.groupsOrdered) {
    const list = i.grouped[g] ?? [];
    lines.push(
      `${i.groupIcons[g]} ${i.groupLabels[g].toUpperCase()} (${list.length})`,
    );
    list.forEach((card, idx) => {
      const title = i.lang === "en" ? card.en : card.vi;
      const rating = i.rating[card.id];
      const suffix =
        rating && g !== i.unratedGroup ? ` (${i.ratingLabels[rating]})` : "";
      const prefix = g === i.rankedGroup ? `  ${idx + 1}.` : "  ·";
      lines.push(`${prefix} ${title}${suffix}`);
    });
    lines.push("");
  }

  return lines.join("\n").trimEnd();
}
