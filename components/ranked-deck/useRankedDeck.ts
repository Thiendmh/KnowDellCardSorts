"use client";

import { useMemo } from "react";
import { useT } from "@/i18n";
import { interestsDeck } from "./decks/interests";
import { leisureDeck } from "./decks/leisure";
import type { RankedDeckDef, RankedDeckId } from "./types";

const DECKS: Record<RankedDeckId, RankedDeckDef> = {
  interests: interestsDeck,
  leisure: leisureDeck,
};

/**
 * Route files are server components and can only hand a plain `deckId` to the
 * client screens; this resolves it to the deck definition and its strings.
 */
export function useRankedDeck(deckId: RankedDeckId) {
  const t = useT();
  const deck = DECKS[deckId];
  const s = useMemo(() => deck.strings(t), [deck, t]);
  const style = useMemo(
    () =>
      ({
        "--deck-color": deck.color,
        "--deck-text-color": deck.textColor,
      }) as React.CSSProperties,
    [deck],
  );
  return { deck, s, t, style };
}

export const NEGATIVE_LABEL_COLOR = "#c0272d";
