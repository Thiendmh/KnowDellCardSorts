"use client";

import { useDroppable } from "@dnd-kit/core";
import type { Card } from "@/types";
import { DraggableCard } from "./DraggableCard";
import { cn } from "@/lib/utils";

export type BucketBadgeTone = "neutral" | "deck" | "danger";

export interface SortBucketColumnProps {
  /** Droppable id — the bucket id. */
  id: string;
  label: string;
  /** CSS color for the label; defaults to secondary text. */
  labelColor?: string;
  count: React.ReactNode;
  tone?: BucketBadgeTone;
  /** Red border, e.g. a bucket over its cap. */
  danger?: boolean;
  emptyLabel: string;
  cards: Card[];
  onCardTap: (cardId: string) => void;
}

/** One droppable bucket on a sort board. Shared by all four decks. */
export function SortBucketColumn({
  id,
  label,
  labelColor,
  count,
  tone = "neutral",
  danger = false,
  emptyLabel,
  cards,
  onCardTap,
}: SortBucketColumnProps) {
  const { isOver, setNodeRef } = useDroppable({ id });

  return (
    <div
      ref={setNodeRef}
      className={cn(
        "flex flex-col rounded-2xl border border-dashed border-clay-oat bg-white p-3 shadow-clay transition-colors",
        isOver && "border-solid border-clay-oat bg-clay-cream",
        danger && "border-solid border-red-400",
      )}
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <div
          className="text-xs font-semibold uppercase tracking-[1px] text-clay-stone"
          style={labelColor ? { color: labelColor } : undefined}
        >
          {label}
        </div>
        <div
          className={cn(
            "shrink-0 rounded-full px-2 py-0.5 text-xs font-bold",
            tone === "danger" && "bg-red-100 text-red-700",
            tone === "neutral" && "bg-clay-oat-light text-clay-stone",
          )}
          style={
            tone === "deck"
              ? {
                  backgroundColor: "var(--deck-color, #078a52)",
                  color: "var(--deck-text-color, #ffffff)",
                }
              : undefined
          }
        >
          {count}
        </div>
      </div>

      <div className="min-h-20 flex-1 space-y-1.5">
        {cards.length === 0 ? (
          <div className="flex items-center justify-center rounded-xl border border-dashed border-clay-oat py-6 text-xs text-clay-stone">
            {emptyLabel}
          </div>
        ) : (
          cards.map((c) => (
            <DraggableCard
              key={c.id}
              card={c}
              compact
              onTap={() => onCardTap(c.id)}
            />
          ))
        )}
      </div>
    </div>
  );
}
