"use client";

import { useMemo } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { careerValueCards } from "@/data/careerValueCards";
import { useCardSortStore } from "@/store/useCardSortStore";
import { useHydrated } from "@/hooks/useHydrated";
import { BUCKETS, ALWAYS_LIMIT, type BucketId } from "@/types";
import { ProgressHeader } from "@/components/shared/ProgressHeader";
import { StickyFooterActions } from "@/components/shared/StickyFooterActions";
import { SortBoard } from "@/components/shared/SortBoard";
import { useT } from "@/i18n";

const DECK_STYLE = {
  "--deck-color": "#078a52",
  "--deck-text-color": "#ffffff",
} as React.CSSProperties;

const NEUTRAL = "border-clay-oat bg-white text-clay-black hover:bg-clay-oat-light";

const OPTION_CLASS: Record<Exclude<BucketId, "unsorted">, string> = {
  always: "border-matcha-300 bg-[#f0fdf6] text-matcha-800 hover:bg-matcha-300/30",
  often: NEUTRAL,
  sometimes: NEUTRAL,
  seldom: NEUTRAL,
  never: "border-red-200 bg-[#fff0f0] text-red-800 hover:bg-red-100",
};

export function SortPageClient() {
  const t = useT();
  const hydrated = useHydrated();
  const router = useRouter();
  const cardBuckets = useCardSortStore((s) => s.cardBuckets);
  const assignCard = useCardSortStore((s) => s.assignCard);
  const syncRankedFromAlways = useCardSortStore((s) => s.syncRankedFromAlways);
  const setStep = useCardSortStore((s) => s.setStep);

  const { unsortedCount, alwaysCount } = useMemo(() => {
    let unsorted = 0;
    let always = 0;
    for (const c of careerValueCards) {
      const b = cardBuckets[c.id] ?? "unsorted";
      if (b === "unsorted") unsorted++;
      else if (b === "always") always++;
    }
    return { unsortedCount: unsorted, alwaysCount: always };
  }, [cardBuckets]);

  const canContinue =
    hydrated && unsortedCount === 0 && alwaysCount === ALWAYS_LIMIT;

  const header = (
    <ProgressHeader
      step={3}
      titleEn="Sort your 54 career values"
      titleVi="Phân loại 54 giá trị nghề nghiệp"
    />
  );

  if (!hydrated) {
    return (
      <main className="min-h-dvh bg-clay-cream" style={DECK_STYLE}>
        {header}
        <div className="container max-w-6xl py-6 text-clay-stone">
          {t.common.loading}
        </div>
      </main>
    );
  }

  function handleAssign(cardId: string, bucket: BucketId) {
    // The store enforces the Always cap; we only surface the refusal.
    const result = assignCard(cardId, bucket);
    if (!result.ok) toast.error(t.sort.toastAlwaysFull(ALWAYS_LIMIT));
    return result.ok;
  }

  function handleContinue() {
    if (!canContinue) {
      toast.error(t.sort.toastIncomplete);
      return;
    }
    syncRankedFromAlways();
    setStep(4);
    router.push("/rank");
  }

  const hint = canContinue
    ? t.sort.ready
    : unsortedCount > 0
      ? t.sort.remaining(unsortedCount)
      : alwaysCount < ALWAYS_LIMIT
        ? t.sort.needMore(ALWAYS_LIMIT - alwaysCount)
        : t.sort.tooMany(alwaysCount - ALWAYS_LIMIT);

  return (
    <main className="min-h-dvh bg-clay-cream pb-20" style={DECK_STYLE}>
      {header}

      <SortBoard
        cards={careerValueCards}
        buckets={cardBuckets}
        levels={BUCKETS}
        label={(b) => t.buckets[b]}
        column={(b, cards) => {
          const n = cards.length;
          if (b === "always") {
            const over = n > ALWAYS_LIMIT;
            return {
              labelColor: "var(--deck-color)",
              count: `${n} / ${ALWAYS_LIMIT}`,
              tone: over ? "danger" : n === ALWAYS_LIMIT ? "deck" : "neutral",
              danger: over,
            };
          }
          return { labelColor: b === "never" ? "#c0272d" : undefined, count: n };
        }}
        optionClass={OPTION_CLASS}
        emptyLabel={t.sort.dropHere}
        returnLabel={t.sort.assignSheetReturn}
        onAssign={handleAssign}
      />

      <StickyFooterActions
        backHref="/instructions"
        continueDisabled={!canContinue}
        onContinueClick={handleContinue}
        hint={hint}
      />
    </main>
  );
}
