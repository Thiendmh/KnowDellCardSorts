"use client";

import { decks } from "@/data/decks";
import { useDeckProgress, type DeckProgressMap } from "@/hooks/useDeckProgress";
import { DeckCard } from "./DeckCard";

export function DeckGrid() {
  const progress = useDeckProgress();
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {decks.map((d) => (
        <DeckCard
          key={d.id}
          deck={d}
          progress={progress[d.id as keyof DeckProgressMap]}
        />
      ))}
    </div>
  );
}
