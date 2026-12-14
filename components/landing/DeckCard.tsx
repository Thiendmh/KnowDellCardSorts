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
  const purpose = lang === "en" ? deck.purposeEn : deck.purposeVi;
  const available = deck.status === "available";
  const status = available ? (progress?.status ?? "not-started") : "not-started";
  const badgeText = !available
    ? t.landing.comingSoon
    : status === "completed"
      ? t.home.statusCompleted
      : status === "in-progress" && progress
        ? t.home.statusInProgress(progress.sorted, progress.total)
        : t.landing.available;
  const ctaText =
    status === "completed"
      ? t.home.viewResults
      : status === "in-progress"
        ? t.home.resume
        : t.landing.tryNow;
  const ctaHref =
    status === "not-started" ? deck.href : (progress?.resumeHref ?? deck.href);

  return (
    <div
      className={cn(
        "relative flex flex-col overflow-hidden rounded-2xl border border-clay-oat bg-white p-5 shadow-clay",
        available ? "transition-transform hover:-translate-y-0.5 hover:shadow-md" : "opacity-75",
      )}
    >
      {/* Deck swatch bar */}
      <div
        className="absolute inset-x-0 top-0 h-[5px] rounded-t-2xl"
        style={{ backgroundColor: deck.swatchColor }}
      />

      <div className="mt-2 mb-3 flex items-center justify-between">
        <span
          className={cn(
            "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold",
            status === "completed"
              ? "bg-matcha-600 text-white"
              : "bg-clay-oat-light text-clay-charcoal",
          )}
        >
          {!available && <Lock className="h-2.5 w-2.5" aria-hidden="true" />}
          {status === "completed" && <Check className="h-3 w-3" aria-hidden="true" />}
          {badgeText}
        </span>
      </div>

      <div className="mb-1 text-base font-bold leading-tight text-clay-black">
        {deck.nameEn}
      </div>
      <div className="mb-3 text-xs text-clay-stone">{deck.nameVi}</div>

      <p className="flex-1 text-sm leading-relaxed text-clay-charcoal">{purpose}</p>

      {status === "in-progress" && progress && (
        <div
          className="mt-3 h-1.5 overflow-hidden rounded-full bg-clay-oat-light"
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

      <div className="mt-4">
        {available ? (
          <Link
            href={ctaHref}
            className="clay-btn clay-btn-pop flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold"
            style={{
              backgroundColor: deck.swatchColor,
              color: deck.swatchTextColor,
            }}
          >
            {ctaText}
            <ArrowRight className="h-4 w-4" />
          </Link>
        ) : (
          <button
            disabled
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-clay-oat py-2.5 text-sm font-semibold text-clay-stone opacity-60 cursor-not-allowed"
          >
            <Lock className="h-3.5 w-3.5" />
            {t.landing.comingSoon}
          </button>
        )}
      </div>
    </div>
  );
}
