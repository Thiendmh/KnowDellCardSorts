"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Copy, Printer, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { useHydrated } from "@/hooks/useHydrated";
import { useLanguage } from "@/i18n";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ProgressHeader } from "@/components/shared/ProgressHeader";
import { ResetDialog } from "@/components/shared/ResetDialog";
import { ProfileLink } from "@/components/shared/ProfileLink";
import { ValueCard } from "@/components/shared/ValueCard";
import { buildRankedDeckClipboardText } from "@/lib/rankedDeckClipboard";
import type { Card } from "@/types";
import type { RankedDeckState } from "@/types/rankedDeck";
import { cn } from "@/lib/utils";
import { useRankedDeck } from "./useRankedDeck";
import type { RankedDeckDef, RankedDeckId, RankedDeckStrings } from "./types";

const labelsOf = (m: Record<string, { label: string }>) =>
  Object.fromEntries(Object.entries(m).map(([k, v]) => [k, v.label]));

export function RankedResultsClient({ deckId }: { deckId: RankedDeckId }) {
  const { deck, s, t, style } = useRankedDeck(deckId);
  const router = useRouter();
  const hydrated = useHydrated();

  const buckets = deck.useStore((st) => st.buckets);
  const rankSize = deck.useStore((st) => st.rankSize);
  const rankedTopN = deck.useStore((st) => st.rankedTopN);
  const rating = deck.useStore((st) => st.rating);
  const currentStep = deck.useStore((st) => st.currentStep);
  const lastUpdatedAt = deck.useStore((st) => st.lastUpdatedAt);
  const canContinueFromSort = deck.useStore((st) => st.canContinueFromSort);
  const canContinueFromRank = deck.useStore((st) => st.canContinueFromRank);
  const isRatingComplete = deck.useStore((st) => st.isRatingComplete);

  // Guard: send back to the earliest unfinished step. Checking only the rating
  // step would let an untouched deck through (nothing to rate = "complete").
  const redirectTo = !hydrated
    ? null
    : !canContinueFromSort().ok
      ? deck.routes.sort
      : !canContinueFromRank().ok
        ? deck.routes.rank
        : !isRatingComplete()
          ? deck.routes.rating
          : null;

  useEffect(() => {
    if (redirectTo) router.replace(redirectTo);
  }, [redirectTo, router]);

  const state: RankedDeckState = useMemo(
    () => ({ buckets, rankSize, rankedTopN, rating, currentStep, lastUpdatedAt }),
    [buckets, rankSize, rankedTopN, rating, currentStep, lastUpdatedAt],
  );
  const grouped = useMemo(
    () => (hydrated ? deck.groupCards(state) : null),
    [hydrated, deck, state],
  );

  const header = (
    <ProgressHeader
      step={5}
      total={4}
      titleEn={s.results.titleEn}
      titleVi={s.results.title}
    />
  );

  if (!hydrated || !grouped || redirectTo) {
    return (
      <main className="min-h-dvh bg-clay-cream" style={style}>
        {header}
        <div className="container max-w-4xl py-6 text-clay-stone">
          {t.common.loading}
        </div>
      </main>
    );
  }

  const insights = deck.buildInsights(state, t);

  return (
    <main className="min-h-dvh bg-clay-cream pb-20 print:pb-0" style={style}>
      {header}
      <div className="container max-w-4xl space-y-4 py-4">
        <p className="text-sm text-clay-stone">{s.results.subtitle}</p>

        <div className="rounded-lg border bg-clay-oat-light/60 p-4">
          <p className="font-medium">{insights.headline}</p>
          {insights.tips.length > 0 && (
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-clay-stone">
              {insights.tips.map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
            </ul>
          )}
        </div>

        {deck.groupsOrdered.map((g) => (
          <ResultsGroupSection
            key={g}
            deck={deck}
            s={s}
            group={g}
            cards={grouped[g]}
            rating={rating}
          />
        ))}

        <div className="flex flex-wrap items-center gap-2">
          <ResultsActions deck={deck} s={s} grouped={grouped} rating={rating} />
          <ProfileLink />
        </div>
      </div>
    </main>
  );
}

interface GroupProps {
  deck: RankedDeckDef;
  s: RankedDeckStrings;
  group: string;
  cards: Card[];
  rating: Record<string, string>;
}

function ResultsGroupSection({ deck, s, group, cards, rating }: GroupProps) {
  const meta = s.groups[group];
  const isRanked = group === deck.rankedGroup;

  return (
    <Accordion
      type="single"
      collapsible
      defaultValue={isRanked ? group : undefined}
    >
      <AccordionItem
        value={group}
        className={cn("rounded-lg border border-l-4", deck.groupStyle[group])}
      >
        <AccordionTrigger className="px-4">
          <div className="flex flex-1 items-baseline justify-between gap-4 text-left">
            <div className="font-semibold">{meta.label}</div>
            <div className="text-sm font-semibold">
              {s.results.countBadge(cards.length)}
            </div>
          </div>
        </AccordionTrigger>
        <AccordionContent className="px-4 pb-4">
          <p className="mb-3 text-sm text-clay-stone">{meta.description}</p>
          {cards.length === 0 ? (
            <p className="text-sm text-clay-stone">{s.results.emptyGroup}</p>
          ) : (
            <div className="space-y-2">
              {cards.map((card, idx) => {
                const level = rating[card.id];
                const ratingLabel =
                  group !== deck.unratedGroup && level !== undefined
                    ? s.ratingLevels[level].label
                    : null;
                return (
                  <div key={card.id} className="flex items-start gap-2">
                    {isRanked && (
                      <span className="shrink-0 text-xs text-clay-stone">
                        {s.results.rankIndex(idx + 1)}
                      </span>
                    )}
                    <div className="min-w-0 flex-1">
                      <ValueCard card={card} compact>
                        {ratingLabel && (
                          <span className="shrink-0 text-xs text-clay-stone">
                            {s.results.ratingBadge(ratingLabel)}
                          </span>
                        )}
                      </ValueCard>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

interface ActionsProps {
  deck: RankedDeckDef;
  s: RankedDeckStrings;
  grouped: Record<string, Card[]>;
  rating: Record<string, string>;
}

function ResultsActions({ deck, s, grouped, rating }: ActionsProps) {
  const lang = useLanguage();
  const router = useRouter();
  const resetAll = deck.useStore((st) => st.resetAll);
  const [resetOpen, setResetOpen] = useState(false);
  const a = s.results.actions;

  async function handleCopy() {
    const text = buildRankedDeckClipboardText({
      header: s.clipboard.header,
      lang,
      groupsOrdered: deck.groupsOrdered,
      grouped,
      rating,
      groupIcons: deck.groupIcons,
      groupLabels: labelsOf(s.groups),
      ratingLabels: labelsOf(s.ratingLevels),
      rankedGroup: deck.rankedGroup,
      unratedGroup: deck.unratedGroup,
    });
    try {
      await navigator.clipboard.writeText(text);
      toast.success(a.copied);
    } catch {
      toast.error(a.copyFailed);
    }
  }

  function handleResetConfirm() {
    resetAll();
    setResetOpen(false);
    router.push("/");
  }

  return (
    <div className="flex flex-wrap gap-2 no-print">
      <Button variant="outline" onClick={handleCopy}>
        <Copy />
        {a.copy}
      </Button>
      <Button variant="outline" onClick={() => window.print()}>
        <Printer />
        {a.print}
      </Button>
      <Button variant="destructive" onClick={() => setResetOpen(true)}>
        <RotateCcw />
        {a.reset}
      </Button>
      <ResetDialog
        open={resetOpen}
        onOpenChange={setResetOpen}
        onConfirm={handleResetConfirm}
        title={s.reset.title}
        body={s.reset.body}
        confirmLabel={s.reset.confirm}
      />
    </div>
  );
}
