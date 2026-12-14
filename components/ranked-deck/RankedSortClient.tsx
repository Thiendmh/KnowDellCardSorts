"use client";

import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useHydrated } from "@/hooks/useHydrated";
import { ProgressHeader } from "@/components/shared/ProgressHeader";
import { StickyFooterActions } from "@/components/shared/StickyFooterActions";
import { SortBoard } from "@/components/shared/SortBoard";
import { NEGATIVE_LABEL_COLOR, useRankedDeck } from "./useRankedDeck";
import type { RankedDeckId } from "./types";

export function RankedSortClient({ deckId }: { deckId: RankedDeckId }) {
  const { deck, s, t, style } = useRankedDeck(deckId);
  const hydrated = useHydrated();
  const router = useRouter();
  const buckets = deck.useStore((st) => st.buckets);
  const assign = deck.useStore((st) => st.assign);
  const canContinueFromSort = deck.useStore((st) => st.canContinueFromSort);
  const setStep = deck.useStore((st) => st.setStep);

  const header = (
    <ProgressHeader
      step={2}
      total={4}
      titleEn={s.sort.titleEn}
      titleVi={s.sort.title}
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

  const total = deck.cards.length;
  const unsortedCount = deck.cards.filter(
    (c) => (buckets[c.id] ?? "unsorted") === "unsorted",
  ).length;
  const canContinue = canContinueFromSort().ok;

  function handleContinue() {
    const result = canContinueFromSort();
    if (!result.ok) {
      const { code, bucket, need, unsortedCount: n } = result.error;
      if (code === "UNSORTED_REMAINING") {
        toast.error(s.sort.toastUnsorted(n ?? 0));
      } else if (code === "BUCKET_UNDERFILLED" && bucket) {
        toast.error(
          s.sort.toastBucketUnderfilled(s.levels[bucket].label, need ?? 0),
        );
      }
      return;
    }
    setStep(3);
    router.push(deck.routes.rank);
  }

  const hint = canContinue
    ? "—"
    : unsortedCount > 0
      ? s.sort.toastUnsorted(unsortedCount)
      : s.sort.instruction;

  return (
    <main className="min-h-dvh bg-clay-cream pb-20" style={style}>
      {header}

      <SortBoard
        cards={deck.cards}
        buckets={buckets}
        levels={deck.levels}
        label={(b) => s.levels[b].label}
        column={(b, cards) => {
          if (b === "unsorted") return { count: cards.length };
          return {
            labelColor: deck.highlightLevels.includes(b)
              ? "var(--deck-color)"
              : b === deck.negativeLevel
                ? NEGATIVE_LABEL_COLOR
                : undefined,
            count: cards.length,
            tone: cards.length < deck.minPerBucket ? "danger" : "deck",
          };
        }}
        optionClass={deck.levelOptionClass}
        emptyLabel={s.sort.unsortedLabel}
        returnLabel={s.sort.unsortedLabel}
        onAssign={assign}
        header={
          <div className="text-sm text-clay-stone">
            {s.sort.counter(total - unsortedCount, total)}
          </div>
        }
      />

      <StickyFooterActions
        backHref={deck.routes.home}
        continueDisabled={!canContinue}
        onContinueClick={handleContinue}
        hint={hint}
      />
    </main>
  );
}
