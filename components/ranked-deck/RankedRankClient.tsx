"use client";

import { useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useHydrated } from "@/hooks/useHydrated";
import { RANK_SIZES } from "@/types/rankedDeck";
import { ProgressHeader } from "@/components/shared/ProgressHeader";
import { StickyFooterActions } from "@/components/shared/StickyFooterActions";
import { RankSizeSelect } from "./RankSizeSelect";
import { RankList } from "./RankList";
import { useRankedDeck } from "./useRankedDeck";
import type { RankedDeckId } from "./types";

export function RankedRankClient({ deckId }: { deckId: RankedDeckId }) {
  const { deck, s, t, style } = useRankedDeck(deckId);
  const router = useRouter();
  const hydrated = useHydrated();

  const buckets = deck.useStore((st) => st.buckets);
  const rankSize = deck.useStore((st) => st.rankSize);
  const rankedTopN = deck.useStore((st) => st.rankedTopN);
  const setRankSize = deck.useStore((st) => st.setRankSize);
  const setRankedTopN = deck.useStore((st) => st.setRankedTopN);
  const canContinueFromSort = deck.useStore((st) => st.canContinueFromSort);
  const canContinueFromRank = deck.useStore((st) => st.canContinueFromRank);
  const setStep = deck.useStore((st) => st.setStep);

  // Guard: if sort isn't complete, send back.
  useEffect(() => {
    if (!hydrated) return;
    if (!canContinueFromSort().ok) router.replace(deck.routes.sort);
  }, [hydrated, canContinueFromSort, router, deck]);

  const eligibleIds = useMemo(
    () =>
      deck.cards
        .filter((c) => buckets[c.id] === deck.rankEligibleBucket)
        .sort((a, b) => a.order - b.order)
        .map((c) => c.id),
    [buckets, deck],
  );
  const eligibleCount = eligibleIds.length;
  const sizeAutoAdjusted = s.rank.sizeAutoAdjusted;

  // Auto-adjust rankSize if the eligible bucket shrank below it.
  useEffect(() => {
    if (!hydrated || rankSize <= eligibleCount) return;
    const fallback = [...RANK_SIZES].reverse().find((n) => n <= eligibleCount);
    if (fallback && fallback !== rankSize) {
      setRankSize(fallback);
      toast.info(sizeAutoAdjusted(fallback));
    }
  }, [hydrated, rankSize, eligibleCount, setRankSize, sizeAutoAdjusted]);

  const restIds = useMemo(
    () => eligibleIds.filter((id) => !rankedTopN.includes(id)),
    [eligibleIds, rankedTopN],
  );

  const header = (
    <ProgressHeader
      step={3}
      total={4}
      titleEn={s.rank.titleEn}
      titleVi={s.rank.title}
    />
  );

  if (!hydrated) {
    return (
      <main className="min-h-dvh bg-clay-cream" style={style}>
        {header}
        <div className="container max-w-6xl py-6 text-clay-stone">
          {t.common.loading}
        </div>
      </main>
    );
  }

  const validation = canContinueFromRank();

  function handleContinue() {
    const result = canContinueFromRank();
    if (!result.ok) {
      toast.error(s.rank.incomplete(result.error.need ?? 0));
      return;
    }
    setStep(4);
    router.push(deck.routes.rating);
  }

  return (
    <main className="min-h-dvh bg-clay-cream pb-20" style={style}>
      {header}
      <div className="container max-w-4xl space-y-4 py-4">
        <p className="text-sm text-clay-stone">{s.rank.instruction}</p>
        <RankSizeSelect
          value={rankSize}
          onChange={setRankSize}
          eligibleCount={eligibleCount}
          strings={s.rank}
        />
        <RankList
          topIds={rankedTopN}
          restIds={restIds}
          cards={deck.cards}
          rankSize={rankSize}
          strings={s.rank}
          onChange={setRankedTopN}
        />
      </div>
      <StickyFooterActions
        backHref={deck.routes.sort}
        continueDisabled={!validation.ok}
        onContinueClick={handleContinue}
        hint={
          validation.ok ? "—" : s.rank.incomplete(validation.error.need ?? 0)
        }
      />
    </main>
  );
}
