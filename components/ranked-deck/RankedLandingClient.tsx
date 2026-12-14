"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, ListChecks } from "lucide-react";
import { useLanguage } from "@/i18n";
import { useRankedDeck } from "./useRankedDeck";
import type { RankedDeckId } from "./types";

export function RankedLandingClient({ deckId }: { deckId: RankedDeckId }) {
  const { deck, s, style } = useRankedDeck(deckId);
  const lang = useLanguage();
  const l = s.landing;

  const steps = [
    { label: l.step1Label, body: l.step1Body },
    { label: l.step2Label, body: l.step2Body },
    { label: l.step3Label, body: l.step3Body },
    { label: l.step4Label, body: l.step4Body },
  ];

  const titlePrimary = lang === "en" ? l.titleEn : l.title;
  const titleSecondary = lang === "en" ? l.title : l.titleEn;

  return (
    <main className="min-h-dvh bg-clay-cream" style={style}>
      <section className="container max-w-3xl py-12 sm:py-16">
        <div className="text-xs uppercase tracking-wide text-clay-stone">
          {s.common.deckNameEn} · {s.common.deckName}
        </div>
        <h1 className="mt-2 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
          {titlePrimary}
        </h1>
        {titlePrimary !== titleSecondary && (
          <p className="mt-1 text-lg text-clay-stone">{titleSecondary}</p>
        )}
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-clay-stone">
          {l.body}
        </p>
        <p className="mt-2 text-sm text-clay-stone">{l.timeHint}</p>

        <h2 className="mt-10 text-xl font-semibold">{l.stepsTitle}</h2>
        <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => {
            const Icon = deck.landingStepIcons[i] ?? ListChecks;
            return (
              <li key={i} className="flex flex-col rounded-lg border bg-white p-4">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--deck-color)_15%,transparent)] text-sm font-semibold text-[var(--deck-color)]">
                    {i + 1}
                  </span>
                  <Icon className="h-4 w-4 text-[var(--deck-color)]" />
                </div>
                <div className="mt-2 font-semibold">{step.label}</div>
                <p className="mt-1 text-sm text-clay-stone">{step.body}</p>
              </li>
            );
          })}
        </ol>

        <div className="mt-8">
          <Button asChild size="lg">
            <Link href={deck.routes.sort}>
              {l.cta}
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
