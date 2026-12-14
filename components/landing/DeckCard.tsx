"use client";

import Link from "next/link";
import { useT, useLanguage } from "@/i18n";
import { ArrowRight, Check, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Deck } from "@/data/decks";
import type { DeckProgress } from "@/lib/deckProgress";

interface DeckCardProps {
  deck: Deck;
  progress?: DeckProgress;
}

export function DeckCard({ deck, progress }: DeckCardProps) {
  const t = useT();
  const lang = useLanguage();
  const en = lang === "en";
  const Icon = deck.icon;
  const available = deck.status === "available";
  const status = available ? (progress?.status ?? "not-started") : "not-started";
  const badgeText = !available
    ? t.landing.comingSoon
    : status === "completed"
      ? t.home.statusCompleted
      : status === "in-progress" && progress
        ? t.home.statusInProgress(progress.sorted, progress.total)
        : null;
  const ctaText =
    status === "completed"
      ? t.home.viewResults
      : status === "in-progress"
        ? t.home.resume
        : t.landing.tryNow;
  const ctaHref =
    status === "not-started" ? deck.href : (progress?.resumeHref ?? deck.href);
  const examples = (en ? deck.exampleEn : deck.exampleVi).split(" · ");

  return (
    <article
      className={cn(
        "relative flex flex-col overflow-hidden rounded-3xl border border-clay-oat bg-white p-6 shadow-clay sm:p-7",
        !available && "opacity-75",
      )}
    >
      <div
        className="absolute inset-x-0 top-0 h-1.5"
        style={{ backgroundColor: deck.swatchColor }}
        aria-hidden="true"
      />

      <div className="flex items-start gap-4">
        <span
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
          style={{ backgroundColor: deck.swatchColor, color: deck.swatchTextColor }}
          aria-hidden="true"
        >
          <Icon className="h-6 w-6" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-xl font-bold leading-snug tracking-[-0.3px] text-clay-black">
            {en ? deck.nameEn : deck.nameVi}
          </h3>
          <div className="mt-0.5 text-sm text-clay-stone">
            {en ? deck.nameVi : deck.nameEn}
          </div>
        </div>
      </div>

      <p className="mt-5 text-base leading-relaxed text-clay-charcoal">
        {en ? deck.purposeEn : deck.purposeVi}
      </p>

      <ul className="mt-4 flex flex-1 flex-wrap content-start gap-1.5">
        {examples.map((ex) => (
          <li
            key={ex}
            className="rounded-full border border-clay-oat bg-clay-cream px-2.5 py-1 text-xs font-medium text-clay-charcoal"
          >
            {ex}
          </li>
        ))}
      </ul>

      {status === "in-progress" && progress && badgeText && (
        <div
          className="mt-5 h-1.5 overflow-hidden rounded-full bg-clay-oat-light"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={progress.total}
          aria-valuenow={progress.sorted}
          aria-label={badgeText}
        >
          <div
            className="h-full rounded-full"
            style={{
              width: `${(progress.sorted / progress.total) * 100}%`,
              backgroundColor: deck.swatchColor,
            }}
          />
        </div>
      )}

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-clay-oat-light pt-5">
        <span
          className={cn(
            "inline-flex items-center gap-1.5 text-sm font-medium",
            status === "completed" ? "text-matcha-600" : "text-clay-stone",
          )}
        >
          {!available && <Lock className="h-3.5 w-3.5" aria-hidden="true" />}
          {status === "completed" && <Check className="h-4 w-4" aria-hidden="true" />}
          {badgeText ?? t.landing.cardCount(deck.cardCount)}
        </span>
        {available && (
          <Link
            href={ctaHref}
            className="clay-btn clay-btn-pop inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-clay-black px-5 text-sm font-semibold text-white shadow-clay hover:bg-[var(--deck)] hover:text-[var(--deck-fg)]"
            style={
              {
                "--deck": deck.swatchColor,
                "--deck-fg": deck.swatchTextColor,
              } as React.CSSProperties
            }
          >
            {ctaText}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        )}
      </div>
    </article>
  );
}
