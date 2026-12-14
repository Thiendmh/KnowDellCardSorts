"use client";

import { useMemo, useState } from "react";
import {
  DndContext,
  type DragEndEvent,
  DragOverlay,
  type DragStartEvent,
  MouseSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import type { Card } from "@/types";
import { ValueCard } from "./ValueCard";
import { SortBucketColumn, type BucketBadgeTone } from "./SortBucketColumn";
import { AssignSheet } from "./AssignSheet";

export interface SortColumnView {
  labelColor?: string;
  count: React.ReactNode;
  tone?: BucketBadgeTone;
  danger?: boolean;
}

interface SortBoardProps<B extends string> {
  cards: readonly Card[];
  /** cardId → bucket; missing ids count as "unsorted". */
  buckets: Record<string, B | "unsorted">;
  levels: readonly B[];
  label: (bucket: B | "unsorted") => string;
  /** Header presentation for a bucket, given the cards currently in it. */
  column: (bucket: B | "unsorted", cards: Card[]) => SortColumnView;
  /** Tailwind classes per level for the tap-to-assign options. */
  optionClass: Record<B, string>;
  emptyLabel: string;
  returnLabel: string;
  onAssign: (cardId: string, bucket: B | "unsorted") => void;
  /** Rendered above the unsorted pile (e.g. a counter). */
  header?: React.ReactNode;
}

/**
 * The sort step shared by all four decks: an unsorted pile, one column per
 * level, mouse drag-and-drop, and a tap-to-assign dialog for touch/keyboard.
 */
export function SortBoard<B extends string>({
  cards,
  buckets,
  levels,
  label,
  column,
  optionClass,
  emptyLabel,
  returnLabel,
  onAssign,
  header,
}: SortBoardProps<B>) {
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  const [tappedCardId, setTappedCardId] = useState<string | null>(null);

  // Mouse only: touch drag is intentionally off so the page can scroll; touch uses the dialog.
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 6 } }),
  );

  const cardMap = useMemo(() => new Map(cards.map((c) => [c.id, c])), [cards]);

  const grouped = useMemo(() => {
    const g = { unsorted: [] } as unknown as Record<B | "unsorted", Card[]>;
    for (const l of levels) g[l] = [];
    for (const c of cards) (g[buckets[c.id] ?? "unsorted"] ?? g.unsorted).push(c);
    return g;
  }, [cards, buckets, levels]);

  const activeCard = activeCardId ? cardMap.get(activeCardId) ?? null : null;
  const tappedCard = tappedCardId ? cardMap.get(tappedCardId) ?? null : null;

  function handleDragStart(e: DragStartEvent) {
    setActiveCardId(String(e.active.id));
  }

  function handleDragEnd(e: DragEndEvent) {
    setActiveCardId(null);
    if (!e.over) return;
    onAssign(String(e.active.id), String(e.over.id) as B | "unsorted");
  }

  function renderColumn(b: B | "unsorted") {
    return (
      <SortBucketColumn
        key={b}
        id={b}
        label={label(b)}
        emptyLabel={emptyLabel}
        cards={grouped[b]}
        onCardTap={setTappedCardId}
        {...column(b, grouped[b])}
      />
    );
  }

  return (
    <>
      <DndContext
        sensors={sensors}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="container max-w-6xl space-y-4 py-4">
          {header}
          {renderColumn("unsorted")}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {levels.map(renderColumn)}
          </div>
        </div>
        <DragOverlay>
          {activeCard ? <ValueCard card={activeCard} compact /> : null}
        </DragOverlay>
      </DndContext>

      <AssignSheet
        card={tappedCard}
        options={levels.map((l) => ({
          id: l,
          label: label(l),
          className: optionClass[l],
        }))}
        currentBucket={tappedCardId ? buckets[tappedCardId] ?? null : null}
        returnLabel={returnLabel}
        onClose={() => setTappedCardId(null)}
        onAssign={(bucket) => {
          if (tappedCardId) onAssign(tappedCardId, bucket);
          setTappedCardId(null);
        }}
      />
    </>
  );
}
