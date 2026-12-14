"use client";

import { useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useHydrated } from "@/hooks/useHydrated";
import { ProgressHeader } from "@/components/shared/ProgressHeader";
import { StickyFooterActions } from "@/components/shared/StickyFooterActions";
import type { Card } from "@/types";
import { RatingSection } from "./RatingSection";
import { useRankedDeck } from "./useRankedDeck";
import type { RankedDeckId } from "./types";

/** Step 4: rate every card in the top buckets (exposure / frequency). */
export function RankedRatingClient({ deckId }: { deckId: RankedDeckId }) {
  const { deck, s, t, style } = useRankedDeck(deckId);
  const router = useRouter();
  const hydrated = useHydrated();

  const buckets = deck.useStore((st) => st.buckets);
  const rating = deck.useStore((st) => st.rating);
  const setRating = deck.useStore((st) => st.setRating);
  const canContinueFromRank = deck.useStore((st) => st.canContinueFromRank);
  const isRatingComplete = deck.useStore((st) => st.isRatingComplete);
  const setStep = deck.useStore((st) => st.setStep);

  useEffect(() => {
    if (!hydrated) return;
    if (!canContinueFromRank().ok) router.replace(deck.routes.rank);
  }, [hydrated, canContinueFromRank, router, deck]);

  const sections = useMemo(
    () =>
      deck.ratedBuckets.map((bucket) => ({
        bucket,
        cards: deck.cards
          .filter((c: Card) => buckets[c.id] === bucket)
          .sort((a, b) => a.order - b.order),
      })),
    [buckets, deck],
  );

  const header = (
    <ProgressHeader
      step={4}
      total={4}
      titleEn={s.rating.titleEn}
      titleVi={s.rating.title}
    />
  );

  if (!hydrated) {
    return (
      <main className="min-h-dvh bg-clay-cream" style={style}>
        {header}
        <div className="container max-w-4xl py-6 text-clay-stone">
          {t.common.loading}
        </div>
      </main>
    );
  }

  const totalCards = sections.reduce((n, sec) => n + sec.cards.length, 0);
  const doneCount = sections.reduce(
    (n, sec) => n + sec.cards.filter((c) => rating[c.id] !== undefined).length,
    0,
  );
  const canContinue = isRatingComplete();

  function handleContinue() {
    if (!isRatingComplete()) {
      toast.error(s.rating.toastIncomplete(totalCards - doneCount));
      return;
    }
    setStep(5);
    router.push(deck.routes.results);
  }

  return (
    <main className="min-h-dvh bg-clay-cream pb-20" style={style}>
      {header}
      <div className="container max-w-4xl space-y-4 py-4">
        <p className="text-sm text-clay-stone">{s.rating.instruction}</p>
        <p className="text-xs text-clay-stone">
          {s.rating.counter(doneCount, totalCards)}
        </p>
        {sections.map(({ bucket, cards }) => (
          <RatingSection
            key={bucket}
            title={s.rating.sectionHeader(s.levels[bucket].label, cards.length)}
            cards={cards}
            levels={deck.ratingLevels}
            levelLabel={(lvl) => s.ratingLevels[lvl].label}
            rating={rating}
            onChange={setRating}
          />
        ))}
      </div>
      <StickyFooterActions
        backHref={deck.routes.rank}
        continueDisabled={!canContinue}
        onContinueClick={handleContinue}
        hint={canContinue ? "—" : s.rating.counter(doneCount, totalCards)}
      />
    </main>
  );
}
