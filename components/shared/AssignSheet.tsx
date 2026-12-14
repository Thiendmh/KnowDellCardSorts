"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Card } from "@/types";
import { Undo2 } from "lucide-react";
import { useLanguage, pickCardDesc } from "@/i18n";
import { cn } from "@/lib/utils";

export interface AssignOption<B extends string> {
  id: B;
  label: string;
  /** Tailwind classes for border / background / text of this option. */
  className: string;
}

interface AssignSheetProps<B extends string> {
  card: Card | null;
  options: AssignOption<B>[];
  currentBucket: B | "unsorted" | null;
  /** Label of the "put back to unsorted" button. */
  returnLabel: string;
  onClose: () => void;
  onAssign: (bucket: B | "unsorted") => void;
}

/** Tap-to-assign dialog: the non-drag way to move a card. Shared by all four decks. */
export function AssignSheet<B extends string>({
  card,
  options,
  currentBucket,
  returnLabel,
  onClose,
  onAssign,
}: AssignSheetProps<B>) {
  const lang = useLanguage();
  return (
    <Dialog open={!!card} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="bg-clay-cream">
        {card && (
          <>
            <DialogHeader>
              <DialogTitle className="font-bold tracking-tight text-clay-black">
                {card.en}
              </DialogTitle>
              <p className="text-sm text-clay-stone">{card.vi}</p>
              <p className="text-xs text-clay-charcoal">
                {pickCardDesc(card, lang)}
              </p>
            </DialogHeader>
            <div className="grid grid-cols-1 gap-2">
              {options.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => onAssign(o.id)}
                  aria-pressed={currentBucket === o.id}
                  className={cn(
                    "clay-btn rounded-xl border p-3 text-left text-sm font-semibold",
                    o.className,
                    currentBucket === o.id &&
                      "ring-2 ring-[var(--deck-color,#078a52)] ring-offset-1",
                  )}
                >
                  {o.label}
                </button>
              ))}
              {currentBucket && currentBucket !== "unsorted" && (
                <button
                  type="button"
                  onClick={() => onAssign("unsorted")}
                  className="clay-btn mt-1 flex items-center gap-2 rounded-xl border border-clay-oat px-4 py-2.5 text-sm font-medium text-clay-charcoal hover:bg-clay-oat-light"
                >
                  <Undo2 className="h-4 w-4" />
                  {returnLabel}
                </button>
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
