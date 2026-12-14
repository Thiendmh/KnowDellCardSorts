"use client";

import type { Card } from "@/types";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { ValueCard } from "@/components/shared/ValueCard";
import { cn } from "@/lib/utils";

interface RatingRowProps {
  card: Card;
  levels: readonly string[];
  levelLabel: (level: string) => string;
  selected: string | undefined;
  onChange: (level: string) => void;
}

function RatingRow({ card, levels, levelLabel, selected, onChange }: RatingRowProps) {
  return (
    <div className="rounded-lg border bg-clay-cream p-3">
      <ValueCard card={card} compact />
      <div className="mt-3 grid grid-cols-3 gap-2">
        {levels.map((lvl) => {
          const active = selected === lvl;
          return (
            <button
              key={lvl}
              type="button"
              onClick={() => onChange(lvl)}
              aria-pressed={active}
              className={cn(
                "rounded-md border px-2 py-2 text-xs font-semibold transition-colors sm:text-sm",
                active
                  ? "border-[var(--deck-color)] bg-[var(--deck-color)] text-[var(--deck-text-color)]"
                  : "border-clay-oat bg-white text-clay-charcoal hover:bg-clay-oat-light",
              )}
            >
              {levelLabel(lvl)}
            </button>
          );
        })}
      </div>
    </div>
  );
}

interface RatingSectionProps {
  /** e.g. "Very high (6)" */
  title: string;
  cards: Card[];
  levels: readonly string[];
  levelLabel: (level: string) => string;
  rating: Record<string, string>;
  onChange: (cardId: string, level: string) => void;
}

/** One collapsible bucket of cards on the rating step (exposure / frequency). */
export function RatingSection({
  title,
  cards,
  levels,
  levelLabel,
  rating,
  onChange,
}: RatingSectionProps) {
  const doneCount = cards.filter((c) => rating[c.id] !== undefined).length;

  return (
    <Accordion type="single" collapsible defaultValue="section">
      <AccordionItem value="section" className="rounded-lg border bg-card">
        <AccordionTrigger className="px-4">
          <div className="flex flex-1 items-center justify-between pr-2 text-left">
            <span className="font-semibold">{title}</span>
            <span className="ml-4 shrink-0 text-xs text-clay-stone">
              {doneCount} / {cards.length}
            </span>
          </div>
        </AccordionTrigger>
        <AccordionContent className="px-4">
          <div className="space-y-2">
            {cards.map((c) => (
              <RatingRow
                key={c.id}
                card={c}
                levels={levels}
                levelLabel={levelLabel}
                selected={rating[c.id]}
                onChange={(lvl) => onChange(c.id, lvl)}
              />
            ))}
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
