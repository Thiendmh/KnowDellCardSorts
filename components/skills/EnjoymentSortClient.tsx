"use client";

import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { motivatedSkillCards } from "@/data/motivatedSkillCards";
import { useMotivatedSkillsStore } from "@/store/useMotivatedSkillsStore";
import { useHydrated } from "@/hooks/useHydrated";
import {
  ENJOYMENT_LEVELS,
  MIN_PER_ENJOYMENT_BUCKET,
  type EnjoymentLevel,
} from "@/types/motivatedSkills";
import { ProgressHeader } from "@/components/shared/ProgressHeader";
import { StickyFooterActions } from "@/components/shared/StickyFooterActions";
import { SortBoard } from "@/components/shared/SortBoard";
import { useT } from "@/i18n";

const DECK_STYLE = {
  "--deck-color": "#fbbd41",
  "--deck-text-color": "#000000",
} as React.CSSProperties;

const NEUTRAL = "border-clay-oat bg-white text-clay-black hover:bg-clay-oat-light";

const OPTION_CLASS: Record<EnjoymentLevel, string> = {
  love: "border-lemon-400 bg-[#fff8e6] text-lemon-700 hover:bg-lemon-400/30",
  "like-a-lot": "border-lemon-400 bg-[#fff8e6] text-lemon-700 hover:bg-lemon-400/20",
  like: NEUTRAL,
  dislike: NEUTRAL,
  hate: "border-red-200 bg-[#fff0f0] text-red-800 hover:bg-red-100",
};

export function EnjoymentSortClient() {
  const t = useT();
  const hydrated = useHydrated();
  const router = useRouter();
  const enjoymentBuckets = useMotivatedSkillsStore((s) => s.enjoymentBuckets);
  const assignEnjoyment = useMotivatedSkillsStore((s) => s.assignEnjoyment);
  const canContinueFromEnjoyment = useMotivatedSkillsStore(
    (s) => s.canContinueFromEnjoyment,
  );
  const setStep = useMotivatedSkillsStore((s) => s.setStep);
  const e = t.skills.enjoyment;

  const header = (
    <ProgressHeader step={2} total={3} titleEn={e.titleEn} titleVi={e.titleVi} />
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

  const unsortedCount = motivatedSkillCards.filter(
    (c) => (enjoymentBuckets[c.id] ?? "unsorted") === "unsorted",
  ).length;
  const canContinue = canContinueFromEnjoyment().ok;

  function handleContinue() {
    const result = canContinueFromEnjoyment();
    if (!result.ok) {
      const { code, bucket, need, unsortedCount: n } = result.error;
      if (code === "UNSORTED_REMAINING") {
        toast.error(e.toastUnsorted(n ?? 0));
      } else if (code === "BUCKET_UNDERFILLED" && bucket) {
        toast.error(e.toastBucketUnderfilled(e.buckets[bucket], need ?? 0));
      }
      return;
    }
    setStep(3);
    router.push("/skills/proficiency");
  }

  const hint = canContinue
    ? "—"
    : unsortedCount > 0
      ? e.toastUnsorted(unsortedCount)
      : e.subtitle;

  return (
    <main className="min-h-dvh bg-clay-cream pb-20" style={DECK_STYLE}>
      {header}

      <SortBoard
        cards={motivatedSkillCards}
        buckets={enjoymentBuckets}
        levels={ENJOYMENT_LEVELS}
        label={(b) => e.buckets[b]}
        column={(b, cards) => {
          const n = cards.length;
          if (b === "unsorted") return { count: n };
          return {
            labelColor:
              b === "love" || b === "like-a-lot"
                ? "var(--deck-color)"
                : b === "hate"
                  ? "#c0272d"
                  : undefined,
            count: e.counterBelow(n),
            tone: n < MIN_PER_ENJOYMENT_BUCKET ? "danger" : "deck",
          };
        }}
        optionClass={OPTION_CLASS}
        emptyLabel={e.dropHere}
        returnLabel={e.assignSheetReturn}
        onAssign={assignEnjoyment}
      />

      <StickyFooterActions
        backHref="/skills"
        continueDisabled={!canContinue}
        onContinueClick={handleContinue}
        hint={hint}
      />
    </main>
  );
}
