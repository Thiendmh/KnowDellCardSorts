"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  DndContext,
  type DragEndEvent,
  DragOverlay,
  type DragStartEvent,
  MouseSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { LayoutGrid, RectangleVertical, SkipForward, Undo2 } from "lucide-react";
import type { Card } from "@/types";
import { cn } from "@/lib/utils";
import { pickCardDesc, useLanguage, useT } from "@/i18n";
import { ValueCard } from "./ValueCard";
import { SortBucketColumn, type BucketBadgeTone } from "./SortBucketColumn";
import { AssignSheet } from "./AssignSheet";

export interface SortColumnView {
  labelColor?: string;
  count: React.ReactNode;
  tone?: BucketBadgeTone;
  danger?: boolean;
}

type View = "focus" | "board";

interface SortBoardProps<B extends string> {
  cards: readonly Card[];
  /** cardId → bucket; missing ids count as "unsorted". */
  buckets: Record<string, B | "unsorted">;
  levels: readonly B[];
  label: (bucket: B | "unsorted") => string;
  /** Header presentation for a bucket, given the cards currently in it. */
  column: (bucket: B | "unsorted", cards: Card[]) => SortColumnView;
  /** Tailwind classes per level for the assign buttons. */
  optionClass: Record<B, string>;
  emptyLabel: string;
  returnLabel: string;
  /** Return `false` when the move was refused (e.g. a full bucket). */
  onAssign: (cardId: string, bucket: B | "unsorted") => boolean | void;
  /** Rendered above the board (e.g. a counter). */
  header?: React.ReactNode;
}

/**
 * The sort step shared by all four decks, in two views over the same state:
 *
 * - **focus** — one unsorted card at a time with big level buttons (and keys
 *   1–5 / Z). Default while anything is unsorted; best on phones.
 * - **board** — the unsorted pile plus one column per level, with mouse
 *   drag-and-drop and a tap-to-assign dialog. Used to review and adjust.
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
  const t = useT();
  const lang = useLanguage();
  const s = t.sortBoard;

  const cardMap = useMemo(() => new Map(cards.map((c) => [c.id, c])), [cards]);

  const grouped = useMemo(() => {
    const g = { unsorted: [] } as unknown as Record<B | "unsorted", Card[]>;
    for (const l of levels) g[l] = [];
    for (const c of cards) (g[buckets[c.id] ?? "unsorted"] ?? g.unsorted).push(c);
    return g;
  }, [cards, buckets, levels]);

  const unsorted = grouped.unsorted;
  const [preferredView, setPreferredView] = useState<View>(() =>
    unsorted.length > 0 ? "focus" : "board",
  );
  // Nothing left to focus on → always the board.
  const view: View = unsorted.length === 0 ? "board" : preferredView;

  // ----- focus view state -----
  const [history, setHistory] = useState<string[]>([]);
  const [skipped, setSkipped] = useState<string[]>([]);
  const [pinnedId, setPinnedId] = useState<string | null>(null);

  const queue = useMemo(() => {
    const later = new Set(skipped);
    return [
      ...unsorted.filter((c) => !later.has(c.id)),
      ...skipped.flatMap((id) => unsorted.filter((c) => c.id === id)),
    ];
  }, [unsorted, skipped]);
  const current =
    (pinnedId && unsorted.find((c) => c.id === pinnedId)) || queue[0] || null;

  function assignCurrent(level: B) {
    if (!current) return;
    if (onAssign(current.id, level) === false) return;
    setHistory((h) => [...h, current.id]);
    setPinnedId(null);
  }

  function undo() {
    const last = history[history.length - 1];
    if (!last) return;
    setHistory((h) => h.slice(0, -1));
    if ((buckets[last] ?? "unsorted") !== "unsorted") onAssign(last, "unsorted");
    setSkipped((sk) => sk.filter((id) => id !== last));
    setPinnedId(last);
  }

  function skip() {
    if (!current || queue.length < 2) return;
    setSkipped((sk) => [...sk.filter((id) => id !== current.id), current.id]);
    setPinnedId(null);
  }

  // ----- board view state -----
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  const [tappedCardId, setTappedCardId] = useState<string | null>(null);

  // Mouse only: touch drag is intentionally off so the page can scroll; touch uses the dialog.
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 6 } }),
  );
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

  // Keyboard shortcuts for the focus view. The ref keeps the listener stable
  // while always calling the latest closures.
  const keyHandler = useRef<(e: KeyboardEvent) => void>(() => {});
  keyHandler.current = (e) => {
    if (view !== "focus" || e.metaKey || e.ctrlKey || e.altKey) return;
    const el = e.target as HTMLElement | null;
    if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) {
      return;
    }
    const n = Number(e.key);
    if (Number.isInteger(n) && n >= 1 && n <= levels.length) {
      e.preventDefault();
      assignCurrent(levels[n - 1]);
    } else if (e.key === "z" || e.key === "Z") {
      e.preventDefault();
      undo();
    }
  };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => keyHandler.current(e);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const viewToggle = (
    <div
      role="group"
      aria-label={s.viewLabel}
      className="inline-flex shrink-0 items-center rounded-full border border-clay-oat bg-white p-0.5 text-xs font-semibold shadow-clay"
    >
      {(
        [
          ["focus", s.focusView, RectangleVertical],
          ["board", s.boardView, LayoutGrid],
        ] as const
      ).map(([id, text, Icon]) => (
        <button
          key={id}
          type="button"
          onClick={() => setPreferredView(id)}
          aria-pressed={view === id}
          disabled={id === "focus" && unsorted.length === 0}
          className={cn(
            "clay-btn inline-flex min-h-11 items-center gap-1.5 rounded-full px-3.5 disabled:cursor-not-allowed disabled:opacity-40 md:min-h-8 md:px-3",
            view === id ? "bg-clay-black text-white" : "text-clay-charcoal",
          )}
        >
          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
          {text}
        </button>
      ))}
    </div>
  );

  const toolbar = (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div className="min-w-0">{header}</div>
      {viewToggle}
    </div>
  );

  if (view === "focus" && current) {
    const total = cards.length;
    const done = total - unsorted.length;
    return (
      <div className="container max-w-xl space-y-3 py-4" data-sort-view="focus">
        {/* The caller's header (a sorted counter) would repeat the progress below. */}
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-sm font-bold text-clay-charcoal">
            {s.progress(done, total)}
          </span>
          {viewToggle}
        </div>

        <div>
          <div className="mb-1.5 text-sm text-clay-stone">{s.prompt}</div>
          <div className="h-1.5 overflow-hidden rounded-full bg-clay-oat-light">
            <div
              className="h-full rounded-full bg-[var(--deck-color,#078a52)] transition-all duration-300"
              style={{ width: `${(done / total) * 100}%` }}
            />
          </div>
        </div>

        <div aria-live="polite">
          <div
            key={current.id}
            className="rounded-2xl border border-clay-oat bg-white p-5 shadow-clay duration-200 animate-in fade-in slide-in-from-right-2 sm:p-6"
          >
            <div className="text-2xl font-bold leading-tight tracking-tight text-clay-black">
              {current.en}
            </div>
            <div className="mt-1 text-base text-clay-stone">{current.vi}</div>
            <p className="mt-3 text-sm leading-relaxed text-clay-charcoal">
              {pickCardDesc(current, lang)}
            </p>
          </div>
        </div>

        <div className="grid gap-2">
          {levels.map((l, i) => (
            <button
              key={l}
              type="button"
              onClick={() => assignCurrent(l)}
              className={cn(
                "clay-btn flex min-h-12 items-center gap-3 rounded-xl border px-3 py-2.5 text-left text-sm font-semibold",
                optionClass[l],
              )}
            >
              <kbd className="hidden h-6 w-6 shrink-0 items-center justify-center rounded-md border border-current font-mono text-xs opacity-60 md:inline-flex">
                {i + 1}
              </kbd>
              <span className="min-w-0 flex-1">{label(l)}</span>
              <span className="shrink-0 font-mono text-xs opacity-70">
                {column(l, grouped[l]).count}
              </span>
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={undo}
            disabled={history.length === 0}
            className="clay-btn inline-flex min-h-11 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-clay-charcoal hover:bg-clay-oat-light disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Undo2 className="h-4 w-4" aria-hidden="true" />
            {s.undo}
          </button>
          <button
            type="button"
            onClick={skip}
            disabled={queue.length < 2}
            className="clay-btn inline-flex min-h-11 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-clay-charcoal hover:bg-clay-oat-light disabled:cursor-not-allowed disabled:opacity-40"
          >
            {s.skip}
            <SkipForward className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p className="hidden text-center text-xs text-clay-stone md:block">
          {s.shortcutHint}
        </p>
      </div>
    );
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
        <div className="container max-w-6xl space-y-4 py-4" data-sort-view="board">
          {toolbar}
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
